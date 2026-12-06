import { LanguageCode } from '../types/mediguide';

export interface UiTranslation {
  brandName: string;
  tagline: string;
  heroTitle: string;
  heroIntro: string;
  checkSymptomsBtn: string;
  exploreLibraryBtn: string;
  navHome: string;
  navCheck: string;
  navLibrary: string;
  navHistory: string;
  navAbout: string;
  philosophyLabel: string;
  philosophyTitle: string;
  howItWorksTitle: string;
  featuresTitle: string;
  aboutTitle: string;
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;
  searchPlaceholder: string;
  selectedCountLabel: string;
  continueQuestionsBtn: string;
  backToSymptomsBtn: string;
  analyzeSymptomsBtn: string;
  newCheckBtn: string;
  emergencyHeading: string;
  consultationHeading: string;
  monitoringHeading: string;
  commonCausesHeading: string;
  otherCausesHeading: string;
  whyTogetherHeading: string;
  evaluationHeading: string;
  precautionsHeading: string;
  foodGuidanceHeading: string;
  foodsEatHeading: string;
  foodsAvoidHeading: string;
  doctorGuidanceHeading: string;
  limitationsHeading: string;
  sourcesHeading: string;
  aiGuideHeading: string;
  aiGuideLoading: string;
  aiGuideRefresh: string;
  disclaimerBanner: string;
  saveToHistoryBtn: string;
  savedToHistoryLabel: string;
  copySummaryBtn: string;
  copiedLabel: string;
  symptomNames: Record<string, string>;
  followUpQuestions: {
    duration: string;
    ageGroup: string;
    severity: string;
    progression: string;
    related: string;
    existingCondition: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, UiTranslation> = {
  en: {
    brandName: 'MediGuide',
    tagline: "Understand Your Symptoms. Don't Fear the Search.",
    heroTitle: 'Calm, medically reviewed guidance before you panic.',
    heroIntro:
      'Searching common symptoms online often leads straight to worst-case diseases. MediGuide puts common, everyday explanations first—while clearly alerting you when warning signs need prompt medical care.',
    checkSymptomsBtn: 'Check Your Symptoms',
    exploreLibraryBtn: 'Browse Health Library',
    navHome: 'Home',
    navCheck: 'Check Symptoms',
    navLibrary: 'Health Library',
    navHistory: 'History',
    navAbout: 'About & Safety',
    philosophyLabel: 'Our Core Philosophy',
    philosophyTitle: 'Common First, Serious When Necessary',
    howItWorksTitle: 'How MediGuide Works',
    featuresTitle: 'Built for Calm, Safe Decisions',
    aboutTitle: 'Why We Built MediGuide',
    step1Title: '01. Select Your Symptoms',
    step1Desc:
      'Pick one or more symptoms from common everyday categories or search manually in plain words.',
    step2Title: '02. Answer Brief Safety Questions',
    step2Desc:
      'Share duration, age group, severity, and whether symptoms are improving or worsening—no unnecessary personal details.',
    step3Title: '03. Review Calm, Sourced Guidance',
    step3Desc:
      'See common causes first, practical self-care steps, warning signs, and when to speak with a doctor.',
    searchPlaceholder: 'Search symptoms (e.g., fever, cough, headache)...',
    selectedCountLabel: 'selected',
    continueQuestionsBtn: 'Continue to Follow-Up Questions',
    backToSymptomsBtn: 'Edit Symptoms',
    analyzeSymptomsBtn: 'View Guided Analysis',
    newCheckBtn: 'Start New Check',
    emergencyHeading: 'Emergency: Seek Immediate Medical Attention',
    consultationHeading: 'Medical Consultation: Contact a Healthcare Professional Soon',
    monitoringHeading: 'General Monitoring: Rest, Care, and Watch for Changes',
    commonCausesHeading: '1. Possible Common Causes',
    otherCausesHeading: '2. Other Relevant Possible Causes',
    whyTogetherHeading: '3. Why These Symptoms Might Occur Together',
    evaluationHeading: '4. Factors That Require Further Medical Evaluation',
    precautionsHeading: 'Medically Reviewed Precautions & Self-Care',
    foodGuidanceHeading: 'Food Instructions: What to Eat & Avoid During These Symptoms',
    foodsEatHeading: 'Helpful Foods & Drinks to Choose',
    foodsAvoidHeading: 'Foods & Drinks to Limit or Avoid',
    doctorGuidanceHeading: 'When to Consult a Doctor & Age-Specific Safety',
    limitationsHeading: '5. Confidence & Limitations of This Information',
    sourcesHeading: 'Verified Medical Sources & Review Dates',
    aiGuideHeading: 'AI Plain-Language Guide (Grounded in Reviewed Data)',
    aiGuideLoading: 'Preparing a calm, plain-language explanation from reviewed medical guidance...',
    aiGuideRefresh: 'Generate Plain-Language Explanation',
    disclaimerBanner:
      'MediGuide provides educational health information only. It does not replace a doctor, cannot guarantee 100% accuracy, and never diagnoses serious conditions from symptoms alone.',
    saveToHistoryBtn: 'Save to Local History',
    savedToHistoryLabel: 'Saved Locally',
    copySummaryBtn: 'Copy Summary for Doctor',
    copiedLabel: 'Summary Copied',
    symptomNames: {
      fever: 'Fever',
      cold: 'Cold / Runny Nose',
      cough: 'Cough',
      headache: 'Headache',
      stomach_pain: 'Stomach Pain',
      body_pain: 'Body Pain',
      sore_throat: 'Sore Throat',
      vomiting: 'Vomiting / Nausea',
      diarrhea: 'Diarrhea',
      fatigue: 'Fatigue',
      dizziness: 'Dizziness',
      breathing_difficulties: 'Breathing Difficulties',
      chest_pain: 'Chest Pain or Tightness',
      arm_jaw_back_pain: 'Pain Spreading to Arm, Jaw, or Back',
      cold_sweats: 'Sudden Cold Sweats',
      cough_over_2_weeks: 'Persistent Cough (2+ Weeks) or Coughing Blood',
      night_sweats: 'Drenching Night Sweats',
      unexplained_weight_loss: 'Unexplained Weight Loss or Appetite Loss',
      unexplained_lump: 'Persistent Unexplained Lump or Swelling',
      unusual_bleeding: 'Unusual Unexplained Bleeding or Bruising',
      rash: 'Skin Rash',
      loss_of_taste_smell: 'Loss of Taste or Smell',
      dehydration_signs: 'Signs of Dehydration',
      neck_stiffness: 'Stiff Neck or Light Sensitivity',
      confusion: 'Confusion or Extreme Drowsiness',
      high_persistent_fever: 'Very High Fever (39.4°C / 103°F+)',
      blood_in_stool_vomit: 'Blood in Vomit or Stool',
      ear_pain: 'Ear Pain or Pressure',
    },
    followUpQuestions: {
      duration: 'How long have you experienced these symptoms?',
      ageGroup: 'What is your age group?',
      severity: 'How severe are the symptoms right now?',
      progression: 'Are the symptoms improving or worsening?',
      related: 'Are there any other related symptoms or warning signs?',
      existingCondition: 'Any age or existing health considerations we should factor in?',
    },
  },
  hi: {
    brandName: 'MediGuide',
    tagline: 'अपने लक्षणों को समझें। खोज से डरें नहीं।',
    heroTitle: 'घबराने से पहले शांत और चिकित्सीय रूप से जांची गई जानकारी।',
    heroIntro:
      'ऑनलाइन सामान्य लक्षण खोजना अक्सर डरावनी बीमारियों की ओर ले जाता है। MediGuide पहले सामान्य कारण दिखाता है—और केवल ज़रूरी होने पर चेतावनी के संकेतों के बारे में सावधान करता है।',
    checkSymptomsBtn: 'लक्षण जांचें',
    exploreLibraryBtn: 'स्वास्थ्य पुस्तकालय देखें',
    navHome: 'होम',
    navCheck: 'लक्षण जांचें',
    navLibrary: 'स्वास्थ्य जानकारी',
    navHistory: 'इतिहास',
    navAbout: 'सुरक्षा और परिचय',
    philosophyLabel: 'हमारा मुख्य सिद्धांत',
    philosophyTitle: 'पहले सामान्य कारण, ज़रूरत पड़ने पर गंभीर संकेत',
    howItWorksTitle: 'MediGuide कैसे काम करता है',
    featuresTitle: 'शांत और सुरक्षित निर्णयों के लिए निर्मित',
    aboutTitle: 'हमने MediGuide क्यों बनाया',
    step1Title: '01. अपने लक्षण चुनें',
    step1Desc: 'सामान्य लक्षणों में से एक या अधिक चुनें या सरल शब्दों में खोजें।',
    step2Title: '02. संक्षिप्त सुरक्षा प्रश्न',
    step2Desc: 'अवधि, आयु वर्ग, तीव्रता और स्थिति के बारे में बताएं—अनावश्यक निजी जानकारी नहीं ली जाती।',
    step3Title: '03. शांत और प्रमाणित मार्गदर्शन',
    step3Desc: 'पहले सामान्य कारण, सुरक्षित देखभाल, चेतावनी संकेत और डॉक्टर से मिलने की सलाह देखें।',
    searchPlaceholder: 'लक्षण खोजें (जैसे बुखार, खांसी, सिरदर्द)...',
    selectedCountLabel: 'चयनित',
    continueQuestionsBtn: 'आगे के प्रश्नों पर जाएं',
    backToSymptomsBtn: 'लक्षण बदलें',
    analyzeSymptomsBtn: 'लक्षण विश्लेषण देखें',
    newCheckBtn: 'नई जांच शुरू करें',
    emergencyHeading: 'आपातकाल: तुरंत चिकित्सा सहायता लें',
    consultationHeading: 'चिकित्सा परामर्श: जल्द ही डॉक्टर से संपर्क करें',
    monitoringHeading: 'सामान्य निगरानी: आराम करें, देखभाल करें और बदलाव देखें',
    commonCausesHeading: '1. संभावित सामान्य कारण',
    otherCausesHeading: '2. अन्य प्रासंगिक संभावित कारण',
    whyTogetherHeading: '3. ये लक्षण एक साथ क्यों हो सकते हैं',
    evaluationHeading: '4. वे बातें जिनके लिए डॉक्टर की जांच आवश्यक है',
    precautionsHeading: 'चिकित्सीय रूप से जांची गई सावधानियां और देखभाल',
    foodGuidanceHeading: 'इन लक्षणों के दौरान क्या खाएं और क्या न खाएं',
    foodsEatHeading: 'सहायक भोजन और पेय (क्या खाएं)',
    foodsAvoidHeading: 'इन चीजों से बचें या सीमित करें',
    doctorGuidanceHeading: 'डॉक्टर से कब मिलें और आयु-आधारित सुरक्षा',
    limitationsHeading: '5. जानकारी की सीमाएं और विश्वास स्तर',
    sourcesHeading: 'विश्वसनीय चिकित्सा स्रोत और समीक्षा तिथियां',
    aiGuideHeading: 'AI सरल भाषा मार्गदर्शिका (समीक्षित जानकारी पर आधारित)',
    aiGuideLoading: 'समीक्षित चिकित्सा मार्गदर्शन से शांत और सरल व्याख्या तैयार हो रही है...',
    aiGuideRefresh: 'सरल व्याख्या तैयार करें',
    disclaimerBanner:
      'MediGuide केवल शैक्षिक स्वास्थ्य जानकारी देता है। यह डॉक्टर का विकल्प नहीं है, 100% सटीकता की गारंटी नहीं देता, और केवल लक्षणों से गंभीर बीमारी का निदान नहीं करता।',
    saveToHistoryBtn: 'स्थानीय इतिहास में सहेजें',
    savedToHistoryLabel: 'स्थानीय रूप से सहेजा गया',
    copySummaryBtn: 'डॉक्टर के लिए सारांश कॉपी करें',
    copiedLabel: 'सारांश कॉपी हो गया',
    symptomNames: {
      fever: 'बुखार (Fever)',
      cold: 'जुकाम / बहती नाक (Cold)',
      cough: 'खांसी (Cough)',
      headache: 'सिरदर्द (Headache)',
      stomach_pain: 'पेट दर्द (Stomach Pain)',
      body_pain: 'शरीर में दर्द (Body Pain)',
      sore_throat: 'गले में खराश (Sore Throat)',
      vomiting: 'उल्टी / मतली (Vomiting)',
      diarrhea: 'दस्त (Diarrhea)',
      fatigue: 'थकान (Fatigue)',
      dizziness: 'चक्कर आना (Dizziness)',
      breathing_difficulties: 'सांस लेने में कठिनाई (Breathing Difficulties)',
      chest_pain: 'सीने में दर्द या जकड़न',
      arm_jaw_back_pain: 'बांह, जबड़े या पीठ तक फैलता दर्द',
      cold_sweats: 'अचानक ठंडा पसीना आना',
      cough_over_2_weeks: '2+ सप्ताह से लगातार खांसी या बलगम में खून',
      night_sweats: 'रात में अत्यधिक पसीना आना',
      unexplained_weight_loss: 'बिना कारण वजन या भूख कम होना',
      unexplained_lump: 'लंबे समय से बिना कारण गांठ या सूजन',
      unusual_bleeding: 'बिना कारण असामान्य रक्तस्राव या नील पड़ना',
      rash: 'त्वचा पर चकत्ते',
      loss_of_taste_smell: 'स्वाद या गंध की कमी',
      dehydration_signs: 'निर्जलीकरण के संकेत',
      neck_stiffness: 'गर्दन में अकड़न',
      confusion: 'भ्रम या अत्यधिक सुस्ती',
      high_persistent_fever: 'तेज़ बुखार (39.4°C+)',
      blood_in_stool_vomit: 'उल्टी या मल में खून',
      ear_pain: 'कान में दर्द या दबाव',
    },
    followUpQuestions: {
      duration: 'आपको ये लक्षण कब से महसूस हो रहे हैं?',
      ageGroup: 'आपका आयु वर्ग क्या है?',
      severity: 'अभी लक्षण कितने गंभीर हैं?',
      progression: 'क्या लक्षण बेहतर हो रहे हैं या बढ़ रहे हैं?',
      related: 'क्या कोई अन्य संबंधित लक्षण या चेतावनी संकेत हैं?',
      existingCondition: 'क्या कोई विशेष आयु या पूर्व स्वास्थ्य स्थिति है?',
    },
  },
  te: {
    brandName: 'MediGuide',
    tagline: 'మీ లక్షణాలను అర్థం చేసుకోండి. శోధనకు భయపడకండి.',
    heroTitle: 'భయపడే ముందు ప్రశాంతమైన, వైద్యపరంగా సమీక్షించిన మార్గదర్శకత్వం.',
    heroIntro:
      'సాధారణ లక్షణాలను ఆన్‌లైన్‌లో వెతకడం వల్ల తరచుగా భయపెట్టే వ్యాధుల సమాచారం కనిపిస్తుంది. MediGuide ముందుగా సాధారణ కారణాలను వివరిస్తుంది—అవసరమైనప్పుడు మాత్రమే హెచ్చరిక సంకేతాలను తెలియజేస్తుంది.',
    checkSymptomsBtn: 'లక్షణాలను తనిఖీ చేయండి',
    exploreLibraryBtn: 'ఆరోగ్య సమాచార లైబ్రరీ',
    navHome: 'హోమ్',
    navCheck: 'లక్షణాల తనిఖీ',
    navLibrary: 'ఆరోగ్య లైబ్రరీ',
    navHistory: 'చరిత్ర',
    navAbout: 'భద్రత & పరిచయం',
    philosophyLabel: 'మా ప్రధాన సూత్రం',
    philosophyTitle: 'ముందు సాధారణ కారణాలు, అవసరమైతేనే తీవ్రమైన సంకేతాలు',
    howItWorksTitle: 'MediGuide ఎలా పనిచేస్తుంది',
    featuresTitle: 'ప్రశాంతమైన, సురక్షిత నిర్ణయాల కోసం',
    aboutTitle: 'మేము MediGuide ఎందుకు నిర్మించాము',
    step1Title: '01. మీ లక్షణాలను ఎంచుకోండి',
    step1Desc: 'సాధారణ లక్షణాలలో ఒకటి లేదా అంతకంటే ఎక్కువ ఎంచుకోండి లేదా శోధించండి.',
    step2Title: '02. చిన్న భద్రతా ప్రశ్నలకు సమాధానం ఇవ్వండి',
    step2Desc: 'కాలపరిమితి, వయస్సు, తీవ్రత మరియు మార్పుల గురించి చెప్పండి—అనవసర వ్యక్తిగత వివరాలు అవసరం లేదు.',
    step3Title: '03. ప్రశాంతమైన, ఆధారిత మార్గదర్శకత్వం',
    step3Desc: 'ముందుగా సాధారణ కారణాలు, జాగ్రత్తలు, హెచ్చరిక సంకేతాలు మరియు డాక్టర్ సలహా పొందండి.',
    searchPlaceholder: 'లక్షణాలను వెతకండి (ఉదా. జ్వరం, దగ్గు, తలనొప్పి)...',
    selectedCountLabel: 'ఎంచుకున్నవి',
    continueQuestionsBtn: 'తదుపరి ప్రశ్నలకు వెళ్లండి',
    backToSymptomsBtn: 'లక్షణాలను మార్చండి',
    analyzeSymptomsBtn: 'లక్షణ విశ్లేషణ చూడండి',
    newCheckBtn: 'కొత్త తనిఖీ ప్రారంభించండి',
    emergencyHeading: 'అత్యవసరం: తక్షణమే వైద్య సహాయం పొందండి',
    consultationHeading: 'వైద్య సంప్రదింపు: త్వరలో డాక్టర్‌ను సంప్రదించండి',
    monitoringHeading: 'సాధారణ పర్యవేక్షణ: విశ్రాంతి తీసుకోండి మరియు మార్పులను గమనించండి',
    commonCausesHeading: '1. సాధ్యమైన సాధారణ కారణాలు',
    otherCausesHeading: '2. ఇతర సంబంధిత సాధారణ/మధ్యస్థ కారణాలు',
    whyTogetherHeading: '3. ఈ లక్షణాలు కలిసి ఎందుకు రావచ్చు',
    evaluationHeading: '4. డాక్టర్ పరీక్ష అవసరమయ్యే అంశాలు',
    precautionsHeading: 'వైద్యపరంగా సమీక్షించిన జాగ్రత్తలు & స్వీయ సంరక్షణ',
    foodGuidanceHeading: 'ఈ లక్షణాల సమయంలో తినవలసిన మరియు నివారించవలసిన ఆహారం',
    foodsEatHeading: 'తీసుకోదగిన ఆహారం & పానీయాలు',
    foodsAvoidHeading: 'తగ్గించవలసిన లేదా నివారించవలసిన ఆహారం',
    doctorGuidanceHeading: 'డాక్టర్‌ను ఎప్పుడు సంప్రదించాలి & వయస్సు భద్రత',
    limitationsHeading: '5. సమాచారం యొక్క పరిమితులు మరియు విశ్వసనీయత',
    sourcesHeading: 'విశ్వసనీయ వైద్య వనరులు & సమీక్ష తేదీలు',
    aiGuideHeading: 'AI సరళ భాషా మార్గదర్శి (సమీక్షించిన సమాచారంపై ఆధారితం)',
    aiGuideLoading: 'సమీక్షించిన వైద్య సమాచారం నుండి ప్రశాంతమైన వివరణ సిద్ధమవుతోంది...',
    aiGuideRefresh: 'సరళ వివరణ పొందండి',
    disclaimerBanner:
      'MediGuide విద్యాపరమైన ఆరోగ్య సమాచారం మాత్రమే అందిస్తుంది. ఇది డాక్టర్‌కు ప్రత్యామ్నాయం కాదు, 100% ఖచ్చితత్వానికి హామీ ఇవ్వదు మరియు లక్షణాల ఆధారంగా తీవ్ర వ్యాధులను నిర్ధారించదు.',
    saveToHistoryBtn: 'స్థానిక చరిత్రలో సేవ్ చేయండి',
    savedToHistoryLabel: 'స్థానికంగా సేవ్ చేయబడింది',
    copySummaryBtn: 'డాక్టర్ కోసం సారాంశం కాపీ చేయండి',
    copiedLabel: 'సారాంశం కాపీ అయింది',
    symptomNames: {
      fever: 'జ్వరం (Fever)',
      cold: 'జలుబు / ముక్కు కారడం (Cold)',
      cough: 'దగ్గు (Cough)',
      headache: 'తలనొప్పి (Headache)',
      stomach_pain: 'కడుపు నొప్పి (Stomach Pain)',
      body_pain: 'శరీర నొప్పులు (Body Pain)',
      sore_throat: 'గొంతు నొప్పి (Sore Throat)',
      vomiting: 'వాంతులు / వికారం (Vomiting)',
      diarrhea: 'విరేచనాలు (Diarrhea)',
      fatigue: 'అలసట (Fatigue)',
      dizziness: 'తలతిరగడం (Dizziness)',
      breathing_difficulties: 'శ్వాస తీసుకోవడంలో ఇబ్బంది (Breathing Difficulties)',
      chest_pain: 'ఛాతీ నొప్పి లేదా బిగుతు',
      arm_jaw_back_pain: 'చేయి, దవడ లేదా వీపుకు వ్యాపించే నొప్పి',
      cold_sweats: 'హఠాత్తుగా చల్లటి చెమటలు',
      cough_over_2_weeks: '2+ వారాలుగా దగ్గు లేదా కఫంలో రక్తం',
      night_sweats: 'రాత్రిపూట తీవ్రమైన చెమటలు',
      unexplained_weight_loss: 'కారణం లేకుండా బరువు లేదా ఆకలి తగ్గడం',
      unexplained_lump: 'తగ్గని గడ్డ లేదా వాపు',
      unusual_bleeding: 'కారణం లేని రక్తస్రావం లేదా గాయాలు',
      rash: 'చర్మంపై దద్దుర్లు',
      loss_of_taste_smell: 'రుచి లేదా వాసన తగ్గడం',
      dehydration_signs: 'నీరు తగ్గిన సంకేతాలు',
      neck_stiffness: 'మెడ బిగుతు లేదా వెలుతురు అసహనం',
      confusion: 'గందరగోళం లేదా తీవ్ర నిద్రమత్తు',
      high_persistent_fever: 'అధిక జ్వరం (39.4°C+)',
      blood_in_stool_vomit: 'వాంతి లేదా మలంలో రక్తం',
      ear_pain: 'చెవి నొప్పి లేదా ఒత్తిడి',
    },
    followUpQuestions: {
      duration: 'ఈ లక్షణాలు ఎంతకాలంగా ఉన్నాయి?',
      ageGroup: 'మీ వయస్సు వర్గం ఏమిటి?',
      severity: 'ప్రస్తుతం లక్షణాలు ఎంత తీవ్రంగా ఉన్నాయి?',
      progression: 'లక్షణాలు మెరుగుపడుతున్నాయా లేదా పెరుగుతున్నాయా?',
      related: 'ఇతర సంబంధిత లక్షణాలు లేదా హెచ్చరిక సంకేతాలు ఉన్నాయా?',
      existingCondition: 'గుర్తించవలసిన వయస్సు లేదా ముందస్తు ఆరోగ్య పరిస్థితులు ఉన్నాయా?',
    },
  },
};
