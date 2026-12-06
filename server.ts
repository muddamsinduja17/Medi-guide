import 'dotenv/config';
import express, { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI, Type } from '@google/genai';

const PORT = Number(process.env.PORT) || 3000;
const app = express();

app.use(express.json({ limit: '100kb' }));

interface ExplainRequestBody {
  symptoms?: unknown;
  triageLevel?: unknown;
  duration?: unknown;
  ageGroup?: unknown;
  severity?: unknown;
  progression?: unknown;
  commonCauses?: unknown;
  otherRelevantCauses?: unknown;
  language?: unknown;
}

const LANGUAGE_LABEL: Record<string, string> = {
  en: 'simple, calm English',
  hi: 'simple, calm Hindi (हिन्दी in Devanagari script)',
  te: 'simple, calm Telugu (తెలుగు in Telugu script)',
};

function sanitizeStringArray(input: unknown, maxItems = 8, maxLen = 180): string[] {
  if (!Array.isArray(input)) {
    return [];
  }
  return input
    .filter((item): item is string => typeof item === 'string')
    .map((item) => item.trim().slice(0, maxLen))
    .filter(Boolean)
    .slice(0, maxItems);
}

app.post('/api/explain', async (req: Request, res: Response) => {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    res.status(503).json({
      error:
        'AI plain-language narration requires GEMINI_API_KEY to be configured in Settings > Secrets. Your clinically reviewed symptom guidance remains fully available.',
    });
    return;
  }

  const body = (req.body ?? {}) as ExplainRequestBody;
  const symptoms = sanitizeStringArray(body.symptoms, 15, 80);
  const commonCauses = sanitizeStringArray(body.commonCauses, 5, 220);
  const otherRelevantCauses = sanitizeStringArray(body.otherRelevantCauses, 4, 220);
  const triageLevel =
    typeof body.triageLevel === 'string' &&
    ['emergency', 'consultation', 'monitoring'].includes(body.triageLevel)
      ? body.triageLevel
      : 'monitoring';
  const duration = typeof body.duration === 'string' ? body.duration.slice(0, 60) : 'unknown';
  const ageGroup = typeof body.ageGroup === 'string' ? body.ageGroup.slice(0, 60) : 'adult';
  const severity = typeof body.severity === 'string' ? body.severity.slice(0, 60) : 'mild';
  const progression =
    typeof body.progression === 'string' ? body.progression.slice(0, 60) : 'stable';
  const langCode =
    typeof body.language === 'string' && ['en', 'hi', 'te'].includes(body.language)
      ? body.language
      : 'en';

  if (symptoms.length === 0) {
    res.status(400).json({ error: 'At least one symptom is required for explanation.' });
    return;
  }

  const targetLanguage = LANGUAGE_LABEL[langCode] ?? LANGUAGE_LABEL.en;

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const systemInstruction = `You are MediGuide's calm medical communication assistant.
Your ONLY job is to explain the clinically reviewed triage output provided in the prompt in ${targetLanguage}.
Strict medical safety rules:
1. Follow "Common First, Serious When Necessary": explain common everyday causes before mentioning other possibilities.
2. NEVER invent new diagnoses, NEVER speculate about cancer or rare frightening diseases from common symptoms, and NEVER prescribe medications or dosages.
3. Explain clearly why the listed symptoms can occur together, what factors mean a doctor should evaluate them, and clearly state the uncertainty and limitations (not a diagnosis, does not replace a doctor).
4. Keep tone warm, reassuring, calm, and easy to understand for everyday readers without medical jargon.
5. Output all text fields strictly in ${targetLanguage}.`;

    const promptContent = `Reviewed Triage Context:
- Selected symptoms: ${symptoms.join(', ')}
- Duration: ${duration}
- Age group: ${ageGroup}
- Severity: ${severity}
- Progression: ${progression}
- Validated triage level: ${triageLevel}
- Clinically reviewed common causes: ${commonCauses.join(' | ') || 'Common mild viral or hydration-related cause'}
- Other reviewed causes (only if relevant): ${otherRelevantCauses.join(' | ') || 'None prioritized at this stage'}

Provide a calm, structured explanation strictly grounded in the reviewed context above.`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: promptContent,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            calmOverview: {
              type: Type.STRING,
              description:
                'A calm 2-3 sentence summary explaining why these symptoms commonly appear together.',
            },
            commonCausesExplained: {
              type: Type.STRING,
              description:
                'Plain-language walkthrough of the reviewed common causes first, without frightening jargon.',
            },
            otherConsiderations: {
              type: Type.STRING,
              description:
                'Balanced explanation of when other reviewed possibilities or warning signs matter and need a doctor.',
            },
            doctorQuestionsToAsk: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '3 helpful, practical questions to ask a doctor if visiting a clinic.',
            },
            uncertaintyAndLimits: {
              type: Type.STRING,
              description:
                'Honest reminder that symptoms alone cannot confirm a diagnosis and do not replace a doctor.',
            },
          },
          required: [
            'calmOverview',
            'commonCausesExplained',
            'otherConsiderations',
            'doctorQuestionsToAsk',
            'uncertaintyAndLimits',
          ],
        },
      },
    });

    const rawText = (response.text ?? '').trim();
    if (!rawText) {
      res.status(502).json({ error: 'Received an empty response from the AI explanation service.' });
      return;
    }

    const parsed = JSON.parse(rawText) as {
      calmOverview?: string;
      commonCausesExplained?: string;
      otherConsiderations?: string;
      doctorQuestionsToAsk?: string[];
      uncertaintyAndLimits?: string;
    };

    res.json({
      calmOverview: parsed.calmOverview ?? '',
      commonCausesExplained: parsed.commonCausesExplained ?? '',
      otherConsiderations: parsed.otherConsiderations ?? '',
      doctorQuestionsToAsk: Array.isArray(parsed.doctorQuestionsToAsk)
        ? parsed.doctorQuestionsToAsk.slice(0, 4)
        : [],
      uncertaintyAndLimits: parsed.uncertaintyAndLimits ?? '',
      language: langCode,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unable to reach AI explanation service.';
    console.error('Gemini API error in /api/explain:', message);
    res.status(502).json({
      error:
        'AI plain-language explanation is temporarily unavailable. Please verify your API key in Settings > Secrets or rely on the clinically reviewed analysis above.',
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('/{*path}', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MediGuide server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start MediGuide server:', err);
  process.exit(1);
});
