import QRCode from 'qrcode';
import { CLINIC_CONFIG } from './config.js';

// Application State
let config = { ...CLINIC_CONFIG };
let selectedLanguage = 'en';
let selectedTreatments = [];
let selectedVibe = 'excellent';
let generatedReview = '';

// Language Translations Dictionary
const TRANSLATIONS = {
  en: {
    back: "Back",
    customizeTitle: "Tell us about your recovery",
    customizeSubtitle: "Choose the therapy you took and your overall experience below.",
    labelTreatment: "What treatment did you receive?",
    labelExperience: "How was your recovery experience?",
    vibeExc: "Excellent Relief",
    vibeFri: "Caring & Friendly",
    vibePro: "Very Professional",
    btnGenerate: "Generate AI Review",
    resultTitle: "Your Review is Ready!",
    resultSubtitle: "We generated a natural, authentic review based on your feedback.",
    loadingText: "Crafting a professional review...",
    btnCopy: "Copy to Clipboard",
    btnCopied: "Copied! Ready to Paste",
    btnSubmit: "Paste & Submit on Google",
    stepCopy: "Copy Review",
    stepPaste: "Submit on Google",
    inst1: "Tap <strong>\"Copy to Clipboard\"</strong> above.",
    inst2: "Tap <strong>\"Paste & Submit on Google\"</strong> (opens Google Maps).",
    inst3: "Tap 5 stars, hold down in the review box, select <strong>\"Paste\"</strong> and tap <strong>Post</strong>!"
  },
  hi: {
    back: "पीछे",
    customizeTitle: "अपने उपचार के बारे में बताएं",
    customizeSubtitle: "आपने जो थेरेपी ली और अपना अनुभव नीचे चुनें।",
    labelTreatment: "आपको कौन सा उपचार मिला?",
    labelExperience: "आपका अनुभव कैसा रहा?",
    vibeExc: "उत्कृष्ट राहत",
    vibeFri: "मैत्रीपूर्ण व्यवहार",
    vibePro: "बहुत पेशेवर",
    btnGenerate: "AI समीक्षा उत्पन्न करें",
    resultTitle: "आपकी समीक्षा तैयार है!",
    resultSubtitle: "हमने आपकी प्रतिक्रिया के आधार पर एक प्राकृतिक समीक्षा तैयार की है।",
    loadingText: "समीक्षा तैयार की जा रही है...",
    btnCopy: "क्लिपबोर्ड पर कॉपी करें",
    btnCopied: "कॉपी हो गया! पेस्ट करने के लिए तैयार",
    btnSubmit: "गूगल पर पेस्ट और सबमिट करें",
    stepCopy: "समीक्षा कॉपी करें",
    stepPaste: "गूगल पर सबमिट करें",
    inst1: "ऊपर दिए गए <strong>\"क्लिपबोर्ड पर कॉपी करें\"</strong> बटन पर टैप करें।",
    inst2: "फिर <strong>\"गूगल पर पेस्ट और सबमिट करें\"</strong> पर टैप करें (गूगल मैप्स खुलेगा)।",
    inst3: "५ स्टार पर टैप करें, समीक्षा बॉक्स में थोड़ी देर दबाकर रखें, <strong>\"पेस्ट\"</strong> चुनें और पोस्ट करें!"
  },
  mr: { // Marathi
    back: "मागे",
    customizeTitle: "तुमच्या उपचाराबद्दल सांगा",
    customizeSubtitle: "तुम्ही घेतलेले उपचार आणि तुमचा एकंदर अनुभव खाली निवडा.",
    labelTreatment: "तुम्ही कोणते उपचार घेतले?",
    labelExperience: "तुमचा एकंदर अनुभव कसा होता?",
    vibeExc: "उत्कृष्ट आराम",
    vibeFri: "काळजीवाहू आणि मैत्रीपूर्ण",
    vibePro: "अतिशय व्यावसायिक",
    btnGenerate: "AI पुनरावलोकन तयार करा",
    resultTitle: "तुमचे पुनरावलोकन तयार आहे!",
    resultSubtitle: "आम्ही तुमच्या अभिप्रायावर आधारित एक नैसर्गिक पुनरावलोकन तयार केले आहे.",
    loadingText: "पुनरावलोकन तयार करत आहे...",
    btnCopy: "क्लिपबोर्डवर कॉपी करा",
    btnCopied: "कॉपी केले! पेस्ट करण्यासाठी तयार",
    btnSubmit: "गुगलवर पेस्ट करा आणि सबमिट करा",
    stepCopy: "पुनरावलोकन कॉपी करा",
    stepPaste: "गुगलवर सबमिट करा",
    inst1: "वरती दिलेल्या <strong>\"क्लिपबोर्डवर कॉपी करा\"</strong> बटणावर टॅप करा.",
    inst2: "त्यानंतर <strong>\"गुगलवर पेस्ट करा आणि सबमिट करा\"</strong> वर टॅप करा (गुगल मॅप्स उघडेल).",
    inst3: "५ स्टार द्या, पुनरावलोकन बॉक्समध्ये दाबून धरा, <strong>\"पेस्ट\"</strong> निवडा आणि पोस्ट करा!"
  },
  ta: { // Tamil
    back: "பின்னால்",
    customizeTitle: "உங்கள் சிகிச்சை பற்றி கூறவும்",
    customizeSubtitle: "கீழே நீங்கள் பெற்ற சிகிச்சை மற்றும் உங்கள் ஒட்டுமொத்த அனுபவத்தை தேர்வு செய்யவும்.",
    labelTreatment: "நீங்கள் என்ன சிகிச்சை பெற்றீர்கள்?",
    labelExperience: "உங்கள் மீட்பு அனுபவம் எப்படி இருந்தது?",
    vibeExc: "சிறந்த நிவாரணம்",
    vibeFri: "அன்பான மற்றும் நட்பு",
    vibePro: "மிகவும் தொழில்முறை",
    btnGenerate: "AI மதிப்பாய்வை உருவாக்கு",
    resultTitle: "மதிப்பாய்வு தயாராக உள்ளது!",
    resultSubtitle: "உங்கள் பின்னூட்டத்தின் அடிப்படையில் நாங்கள் ஒரு இயற்கையான மதிப்பாய்வை உருவாக்கியுள்ளோம்.",
    loadingText: "மதிப்பாய்வு உருவாக்கப்படுகிறது...",
    btnCopy: "கிளிப்போர்டில் நகலெடு",
    btnCopied: "நகலெடுக்கப்பட்டது! ஒட்ட தயாராக உள்ளது",
    btnSubmit: "கூகுளில் ஒட்டி சமர்ப்பிக்கவும்",
    stepCopy: "மதிப்பாய்வை நகலெடு",
    stepPaste: "கூகுளில் சமர்ப்பி",
    inst1: "மேலே உள்ள <strong>\"கிलीப்போர்டில் நகலெடு\"</strong> பொத்தானை அழுத்தவும்.",
    inst2: "பின்னர் <strong>\"கூகுளில் ஒட்டி சமர்ப்பிக்கவும்\"</strong> என்பதை அழுத்தவும் (கூகுள் மேப்ஸ் திறக்கும்).",
    inst3: "5 நட்சத்திரங்களை அளித்து, மதிப்பாய்வு பெட்டியில் அழுத்திப் பிடித்து, <strong>\"ஒட்டு\"</strong> என்பதைத் தேர்ந்தெடுத்து சமர்ப்பிக்கவும்!"
  },
  kn: { // Kannada
    back: "ಹಿಂದಕ್ಕೆ",
    customizeTitle: "ನಿಮ್ಮ ಚಿಕಿತ್ಸೆಯ ಬಗ್ಗೆ ತಿಳಿಸಿ",
    customizeSubtitle: "ನೀವು ಪಡೆದ ಚಿಕಿತ್ಸೆ ಮತ್ತು ಒಟ್ಟಾರೆ ಅನುಭವವನ್ನು ಕೆಳಗೆ ಆಯ್ಕೆಮಾಡಿ.",
    labelTreatment: "ನೀವು ಯಾವ ಚಿಕಿತ್ಸೆಯನ್ನು ಪಡೆದಿದ್ದೀರಿ?",
    labelExperience: "ನಿಮ್ಮ ಚಿಕಿತ್ಸೆಯ ಅನುಭವ ಹೇಗಿತ್ತು?",
    vibeExc: "ಅತ್ಯುತ್ತಮ ಉಪಶಮನ",
    vibeFri: "ಆತ್ಮೀಯ ಮತ್ತು ಸ್ನೇಹಪರ",
    vibePro: "ಬಹಳ ವೃತ್ತಿಪರ",
    btnGenerate: "AI ವಿಮರ್ಶೆ ರಚಿಸಿ",
    resultTitle: "ನಿಮ್ಮ ವಿಮರ್ಶೆ ಸಿದ್ಧವಾಗಿದೆ!",
    resultSubtitle: "ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆಯ ಆಧಾರದ ಮೇಲೆ ನಾವು ಸಹಜವಾದ ವಿಮರ್ಶೆಯನ್ನು ರಚಿಸಿದ್ದೇವೆ.",
    loadingText: "ವಿಮರ್ಶೆಯನ್ನು ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ...",
    btnCopy: "ಕ್ಲಿಪ್‌ಬೋರ್ಡ್‌ಗೆ ಕಾಪಿ ಮಾಡಿ",
    btnCopied: "ಕಾಪಿ ಮಾಡಲಾಗಿದೆ! ಪೇಸ್ಟ್ ಮಾಡಲು ಸಿದ್ಧ",
    btnSubmit: "ಗೂಗಲ್‌ನಲ್ಲಿ ಪೇಸ್ಟ್ ಮಾಡಿ ಸಬ್ಮಿಟ್ ಮಾಡಿ",
    stepCopy: "ವಿಮರ್ಶೆ ಕಾಪಿ ಮಾಡಿ",
    stepPaste: "ಗೂಗಲ್‌ನಲ್ಲಿ ಸಬ್ಮಿಟ್ ಮಾಡಿ",
    inst1: "ಮೇಲಿರುವ <strong>\"ಕ್ಲಿಪ್‌ಬೋರ್ಡ್‌ಗೆ ಕಾಪಿ ಮಾಡಿ\"</strong> ಬಟನ್ ಟ್ಯಾಪ್ ಮಾಡಿ.",
    inst2: "ನಂತರ <strong>\"ಗೂಗಲ್‌ನಲ್ಲಿ ಪೇಸ್ಟ್ ಮಾಡಿ ಸಬ್ಮಿಟ್ ಮಾಡಿ\"</strong> ಟ್ಯಾಪ್ ಮಾಡಿ (ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್ ತೆರೆಯುತ್ತದೆ).",
    inst3: "5 ಸ್ಟಾರ್ ಒತ್ತಿ, ವಿಮರ್ಶೆ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ದೀರ್ಘವಾಗಿ ಒತ್ತಿ ಹಿಡಿದು, <strong>\"ಪೇಸ್ಟ್\"</strong> ಆಯ್ಕೆಮಾಡಿ ಪೋಸ್ಟ್ ಮಾಡಿ!"
  },
  te: { // Telugu
    back: "వెనుకకు",
    customizeTitle: "మీ చికిత్స గురించి చెప్పండి",
    customizeSubtitle: "మీరు తీసుకున్న చికిత్స మరియు అనుభవాన్ని కింద ఎంచుకోండి.",
    labelTreatment: "మీరు ఏ చికిత్స తీసుకున్నారు?",
    labelExperience: "మీ కోలుకునే అనుభవం ఎలా ఉంది?",
    vibeExc: "అద్భుతమైన ఉపశమనం",
    vibeFri: "ఆదరణ & స్నేహపూర్వక",
    vibePro: "చాలా ప్రొఫెషనల్",
    btnGenerate: "AI సమీక్షను సృష్టించు",
    resultTitle: "మీ సమీక్ష సిద్ధంగా ఉంది!",
    resultSubtitle: "మీ అభిప్రాయం ఆధారంగా మేము ఒక సహజమైన సమీక్షను సృష్టించాము.",
    loadingText: "సమీక్షను సిద్ధం చేస్తున్నాము...",
    btnCopy: "క్లిప్‌బోర్డ్‌కు కాపీ చేయండి",
    btnCopied: "కాపీ చేయబడింది! పేస్ట్ చేయడానికి సిద్ధం",
    btnSubmit: "గూగుల్‌లో పేస్ట్ చేసి సబ్మిట్ చేయండి",
    stepCopy: "సమీక్ష కాపీ చేయండి",
    stepPaste: "గూగుల్‌లో సబ్మిట్ చేయండి",
    inst1: "పైన ఉన్న <strong>\"క్లిప్‌బోర్డ్‌కు కాపీ చేయండి\"</strong> బటన్ నొక్కండి.",
    inst2: "ఆపై <strong>\"గూగుల్‌లో పేస్ట్ చేసి సబ్మిట్ చేయండి\"</strong> నొక్కండి (గూగుల్ మ్యాప్స్ ఓపెన్ అవుతుంది).",
    inst3: "5 స్టార్స్ ఇచ్చి, రివ్యూ బాక్స్‌లో కాసేపు నొక్కి పట్టి, <strong>\"పేస్ట్\"</strong> ఎంచుకుని పోస్ట్ చేయండి!"
  },
  gu: { // Gujarati
    back: "પાછા",
    customizeTitle: "તમારી સારવાર વિશે જણાવો",
    customizeSubtitle: "તમે લીધેલી થેરાપી અને તમારો એકંદર અનુભવ નીચે પસંદ કરો.",
    labelTreatment: "તમે કઈ સારવાર મેળવી?",
    labelExperience: "તમારો સારવારનો અનુભવ કેવો રહ્યો?",
    vibeExc: "ઉત્કૃષ્ટ રાહત",
    vibeFri: "પ્રેમાળ અને મૈત્રીપૂર્ણ",
    vibePro: "ખૂબ જ વ્યાવસાયિક",
    btnGenerate: "AI રિવ્યુ બનાવો",
    resultTitle: "તમારો રિવ્યુ તૈયાર છે!",
    resultSubtitle: "અમે તમારા પ્રતિસાદના આધારે એક કુદરતી રિવ્યુ તૈયાર કર્યો છે.",
    loadingText: "રિવ્યુ તૈયાર થઈ રહ્યો છે...",
    btnCopy: "ક્લિપબોર્ડ પર કોપી કરો",
    btnCopied: "કોપી થઈ ગયું! પેસ્ટ કરવા માટે તૈયાર",
    btnSubmit: "ગુગલ પર પેસ્ટ અને સબમિટ કરો",
    stepCopy: "રિવ્યુ કોપી કરો",
    stepPaste: "ગુગલ પર સબમિટ કરો",
    inst1: "ઉપર આપેલા <strong>\"ક્લિપબોર્ડ પર કોપી કરો\"</strong> બટન પર ટેપ કરો.",
    inst2: "પછી <strong>\"ગુગલ પર પેસ્ટ અને સબમિટ કરો\"</strong> પર ટેપ કરો (ગુગલ મેપ્સ ખુલશે).",
    inst3: "૫ સ્ટાર આપો, રિવ્યુ બોક્સમાં થોડી વાર દબાવી રાખો, <strong>\"પેસ્ટ\"</strong> પસંદ કરો અને પોસ્ટ કરો!"
  },
  bn: { // Bengali
    back: "ফিরে যান",
    customizeTitle: "আপনার চিকিৎসার অভিজ্ঞতা জানান",
    customizeSubtitle: "আপনি কোন থেরাপি নিয়েছেন এবং আপনার অভিজ্ঞতা কেমন ছিল নিচে নির্বাচন করুন।",
    labelTreatment: "আপনি কি চিকিৎসা পেয়েছেন?",
    labelExperience: "আপনার অভিজ্ঞতা কেমন ছিল?",
    vibeExc: "চমৎকার উপশম",
    vibeFri: "আন্তরিক ও বন্ধুত্বপূর্ণ",
    vibePro: "খুবই পেশাদার",
    btnGenerate: "AI রিভিউ তৈরি করুন",
    resultTitle: "আপনার রিভিউ প্রস্তুত!",
    resultSubtitle: "আপনার মতামতের উপর ভিত্তি করে আমরা একটি স্বাভাবিক রিভিউ তৈরি করেছি।",
    loadingText: "রিভিউ তৈরি করা হচ্ছে...",
    btnCopy: "ক্লিপবোর্ডে কপি করুন",
    btnCopied: "কপি করা হয়েছে! পেস্ট করার জন্য প্রস্তুত",
    btnSubmit: "গুগলে পেস্ট ও সাবমিট করুন",
    stepCopy: "রিভিউ কপি করুন",
    stepPaste: "গুগলে সাবমিট করুন",
    inst1: "উপরে দেওয়া <strong>\"ক্লিপবোর্ডে কপি করুন\"</strong> বোতামে চাপুন।",
    inst2: "তারপর <strong>\"গুগলে পেস্ট ও সাবমিট করুন\"</strong> বোতামে চাপুন (গুগল ম্যাপস খুলবে)।",
    inst3: "৫ স্টার দিন, রিভিউ বাক্সে চেপে ধরে রাখুন, <strong>\"পেস্ট\"</strong> নির্বাচন করুন এবং পোস্ট করুন!"
  }
};

// Initialize Application Settings
function initSettings() {
  // Load from LocalStorage if settings were updated via admin panel
  const savedConfig = localStorage.getItem('clinic_review_config');
  if (savedConfig) {
    try {
      config = JSON.parse(savedConfig);
    } catch (e) {
      console.error('Failed parsing saved config, using default config.js values', e);
    }
  }

  // Set default form values in admin screen
  document.getElementById('input-clinic-name').value = config.clinicName;
  document.getElementById('input-doctor-name').value = config.doctorName || '';
  document.getElementById('input-google-link').value = config.googleReviewUrl;
  document.getElementById('input-services').value = config.services.join(', ');
  document.getElementById('input-lang-name').value = config.statewideLanguage.name;
  document.getElementById('input-lang-native').value = config.statewideLanguage.nativeName;
  document.getElementById('input-lang-code').value = config.statewideLanguage.code;
  document.getElementById('input-api-key').value = config.geminiApiKey || '';

  // Update Header Elements
  document.getElementById('header-clinic-name').textContent = config.clinicName;
  const docBadge = document.getElementById('header-doctor-name');
  if (config.doctorName) {
    docBadge.textContent = config.doctorName;
    docBadge.classList.remove('hidden');
  } else {
    docBadge.classList.add('hidden');
  }

  // Update Language Button Label
  const stateBtnLabel = document.getElementById('state-lang-label');
  stateBtnLabel.textContent = `${config.statewideLanguage.name} (${config.statewideLanguage.nativeName})`;

  // Generate Chips in Screen 2
  renderTreatmentChips();

  // Draw Admin QR Code
  generateAdminQRCode();
}

// Generate Treatment Chips dynamically based on Config
function renderTreatmentChips() {
  const container = document.getElementById('treatment-chips');
  container.innerHTML = '';
  selectedTreatments = []; // Reset active selections

  config.services.forEach(service => {
    const chip = document.createElement('button');
    chip.className = 'chip';
    chip.textContent = service;
    chip.addEventListener('click', () => {
      chip.classList.toggle('selected');
      if (chip.classList.contains('selected')) {
        selectedTreatments.push(service);
      } else {
        selectedTreatments = selectedTreatments.filter(item => item !== service);
      }
    });
    container.appendChild(chip);
  });
}

// Navigate Between Screens
function showScreen(screenId) {
  document.querySelectorAll('.app-screen').forEach(screen => {
    screen.classList.remove('active');
  });
  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add('active');
  }
}

// Translate wizard UI based on language code
function translateUI(lang) {
  selectedLanguage = lang;
  const langKey = lang === 'state' ? config.statewideLanguage.code.toLowerCase() : lang;
  const t = TRANSLATIONS[langKey] || TRANSLATIONS.en; // Fallback to English labels

  // Apply translations to UI elements
  document.querySelectorAll('#screen-treatment .t-back, #screen-result .t-back').forEach(el => el.textContent = t.back);
  document.querySelector('.t-customize-title').textContent = t.customizeTitle;
  document.querySelector('.t-customize-subtitle').textContent = t.customizeSubtitle;
  document.querySelector('.t-label-treatment').textContent = t.labelTreatment;
  document.querySelector('.t-label-experience').textContent = t.labelExperience;

  // Vibes
  document.querySelector('.t-vibe-exc').textContent = t.vibeExc;
  document.querySelector('.t-vibe-fri').textContent = t.vibeFri;
  document.querySelector('.t-vibe-pro').textContent = t.vibePro;

  // Review Generation Buttons/Outputs
  document.querySelector('.t-btn-generate').textContent = t.btnGenerate;
  document.querySelector('.t-result-title').textContent = t.resultTitle;
  document.querySelector('.t-result-subtitle').textContent = t.resultSubtitle;
  document.querySelector('.t-loading-text').textContent = t.loadingText;

  // Step Indicators
  document.querySelector('.t-step-copy-lbl').textContent = t.stepCopy;
  document.querySelector('.t-step-paste-lbl').textContent = t.stepPaste;

  // Copy Action
  document.querySelector('.t-btn-copy').textContent = t.btnCopy;
  document.querySelector('.t-btn-copied').textContent = t.btnCopied;
  document.querySelector('.t-btn-submit').textContent = t.btnSubmit;

  // Quick instructions HTML
  document.querySelector('.t-inst-1').innerHTML = t.inst1;
  document.querySelector('.t-inst-2').innerHTML = t.inst2;
  document.querySelector('.t-inst-3').innerHTML = t.inst3;
}

// QR Code Generation
function generateAdminQRCode() {
  const canvas = document.createElement('canvas');
  // Generate QR for the current web URL
  const currentUrl = window.location.origin + window.location.pathname;
  
  QRCode.toCanvas(canvas, currentUrl, {
    width: 256,
    margin: 2,
    color: {
      dark: '#0f766e', // Teal color for QR
      light: '#ffffff'
    }
  }, function (error) {
    if (error) {
      console.error('Failed generating QR code canvas', error);
      return;
    }
    const container = document.getElementById('qr-code-display');
    container.innerHTML = '';
    container.appendChild(canvas);
  });
}

// Call Gemini API to write review
async function generateReviewContent() {
  const apiKey = config.geminiApiKey || CLINIC_CONFIG.geminiApiKey;
  if (!apiKey) {
    alert("API Key missing! Please enter a Gemini API Key in the Admin settings panel (click the gear icon at the bottom-right).");
    showScreen('screen-welcome');
    return;
  }

  // Set up loader
  document.getElementById('review-loader').classList.remove('hidden');
  document.getElementById('review-content-card').classList.add('hidden');
  
  // Experience vibe strings
  const vibeDescriptions = {
    excellent: "highly successful rehabilitation, pain relief, and exceptional clinical recovery",
    friendly: "warm, caring, and encouraging patient support with very friendly staff",
    professional: "extremely professional physiotherapist guidance, clean clinical premises, and expert knowledge"
  };

  const selectedVibeDesc = vibeDescriptions[selectedVibe] || vibeDescriptions.excellent;
  const treatmentString = selectedTreatments.length > 0 
    ? selectedTreatments.join(' and ') 
    : 'physiotherapy treatment';

  // Determine actual code and name of target language
  const isStateCode = selectedLanguage === 'state';
  const targetLanguageName = isStateCode ? config.statewideLanguage.name : (selectedLanguage === 'hi' ? 'Hindi' : 'English');
  const targetLanguageNative = isStateCode ? config.statewideLanguage.nativeName : (selectedLanguage === 'hi' ? 'हिंदी' : 'English');

  // Curated prompt injection
  const systemPrompt = `You are a highly satisfied patient writing a review for a physiotherapy clinic.
Write a realistic, positive, and conversational Google Maps review for this business in ${targetLanguageName} (use native script if writing in ${targetLanguageName}).
Business Name: "${config.clinicName}"
Doctor Name: "${config.doctorName || ''}"
Therapies/Treatments received: "${treatmentString}"
Highlights: "${selectedVibeDesc}"

Strict Guidelines:
1. Write the review ONLY. Do not write introductory, explanatory, or closing sentences (e.g. do not write "Here is your review").
2. Do not use quotes, brackets, hashtags, or placeholders.
3. Keep it brief and realistic, exactly 2 to 3 sentences (under 60 words).
4. The tone must sound like a real person sharing their authentic experience, expressing sincere gratitude for the pain relief and help.
5. If using ${targetLanguageName}, ensure it is written in natural, fluent ${targetLanguageName} (${targetLanguageNative}) script. For Hindi or Marathi, make it sound like native colloquial language.`;

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: systemPrompt
              }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.85,
          maxOutputTokens: 250
        }
      })
    });

    if (!response.ok) {
      const errData = await response.json();
      throw new Error(errData.error?.message || `HTTP error: ${response.status}`);
    }

    const data = await response.json();
    generatedReview = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '';
    
    // Clean up response strings from Gemini if it wrapped quotes
    if (generatedReview.startsWith('"') && generatedReview.endsWith('"')) {
      generatedReview = generatedReview.slice(1, -1);
    }
    
    document.getElementById('generated-review-text').value = generatedReview;
    
    // Show Output Card
    document.getElementById('review-loader').classList.add('hidden');
    document.getElementById('review-content-card').classList.remove('hidden');

    // Reset Copy and submit button state
    resetCopyBtnState();
  } catch (error) {
    console.error('Failed calling Gemini API:', error);
    alert(`Failed to generate review: ${error.message}\n\nPlease check your Gemini API key in the admin panel and try again.`);
    showScreen('screen-treatment');
  }
}

// Reset clipboard copy action button
function resetCopyBtnState() {
  const copyBtn = document.getElementById('copy-review-btn');
  const copyTextWrapper = copyBtn.querySelector('.copy-text');
  const successWrapper = copyBtn.querySelector('.copied-success-msg');
  const googleBtn = document.getElementById('submit-google-btn');
  const copyIndicator = document.getElementById('step-copy-indicator');
  const pasteIndicator = document.getElementById('step-paste-indicator');

  copyBtn.classList.remove('success');
  copyTextWrapper.classList.remove('hidden');
  successWrapper.classList.add('hidden');
  
  googleBtn.classList.add('disabled');
  googleBtn.disabled = true;

  copyIndicator.classList.add('active');
  pasteIndicator.classList.remove('active');
}

// Execute Copy Content to Clipboard
async function copyReviewToClipboard() {
  const reviewTextarea = document.getElementById('generated-review-text');
  const textToCopy = reviewTextarea.value.trim();

  if (!textToCopy) return;

  try {
    // Attempt standard navigator API
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(textToCopy);
    } else {
      // Fallback selector method
      reviewTextarea.select();
      reviewTextarea.setSelectionRange(0, 99999); // Mobile
      document.execCommand('copy');
    }

    // Success styling and flow transition
    const copyBtn = document.getElementById('copy-review-btn');
    const copyTextWrapper = copyBtn.querySelector('.copy-text');
    const successWrapper = copyBtn.querySelector('.copied-success-msg');
    const googleBtn = document.getElementById('submit-google-btn');
    const copyIndicator = document.getElementById('step-copy-indicator');
    const pasteIndicator = document.getElementById('step-paste-indicator');

    copyBtn.classList.add('success');
    copyTextWrapper.classList.add('hidden');
    successWrapper.classList.remove('hidden');

    // Enable step 2 (Submit on Google)
    googleBtn.classList.remove('disabled');
    googleBtn.disabled = false;
    
    copyIndicator.classList.remove('active');
    pasteIndicator.classList.add('active');
    
  } catch (err) {
    console.error('Failed copying text to clipboard', err);
    alert('Failed copying review text. Please copy it manually by selecting and holding the text area.');
  }
}

// Open Predefined Google Review Link
function openGoogleReview() {
  const googleBtn = document.getElementById('submit-google-btn');
  if (googleBtn.classList.contains('disabled')) {
    alert("Please copy the review to your clipboard first by tapping step 1!");
    return;
  }
  
  const targetUrl = config.googleReviewUrl;
  if (!targetUrl) {
    alert("Google review URL is not configured. Please add it in the settings panel.");
    return;
  }

  // Open external link
  window.open(targetUrl, '_blank', 'noopener,noreferrer');
}

// Save Admin Panel Settings
function saveAdminSettings(event) {
  event.preventDefault();

  const servicesInput = document.getElementById('input-services').value;
  const servicesArray = servicesInput.split(',').map(s => s.trim()).filter(s => s.length > 0);

  const updatedConfig = {
    clinicName: document.getElementById('input-clinic-name').value.trim(),
    doctorName: document.getElementById('input-doctor-name').value.trim(),
    googleReviewUrl: document.getElementById('input-google-link').value.trim(),
    services: servicesArray,
    statewideLanguage: {
      name: document.getElementById('input-lang-name').value.trim(),
      nativeName: document.getElementById('input-lang-native').value.trim(),
      code: document.getElementById('input-lang-code').value.trim()
    },
    geminiApiKey: document.getElementById('input-api-key').value.trim()
  };

  localStorage.setItem('clinic_review_config', JSON.stringify(updatedConfig));
  config = updatedConfig;

  // Re-run setup
  initSettings();
  
  alert('Settings saved successfully!');
  showScreen('screen-welcome');
}

// Reset Settings to default
function resetSettings() {
  if (confirm('Are you sure you want to reset settings to default values? This clears overrides.')) {
    localStorage.removeItem('clinic_review_config');
    config = { ...CLINIC_CONFIG };
    initSettings();
    showScreen('screen-welcome');
  }
}

// DOM Content Loaded - Event Listeners setup
document.addEventListener('DOMContentLoaded', () => {
  initSettings();

  // Language buttons
  document.querySelectorAll('.lang-card').forEach(card => {
    card.addEventListener('click', () => {
      const selectedLang = card.getAttribute('data-lang');
      translateUI(selectedLang);
      showScreen('screen-treatment');
    });
  });

  // Vibe selection
  document.querySelectorAll('.vibe-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.vibe-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      selectedVibe = card.getAttribute('data-vibe');
    });
  });

  // Wizard Navigation Back Buttons
  document.getElementById('back-to-welcome').addEventListener('click', () => {
    showScreen('screen-welcome');
  });

  document.getElementById('back-to-treatment').addEventListener('click', () => {
    showScreen('screen-treatment');
  });

  // Action flow buttons
  document.getElementById('generate-review-btn').addEventListener('click', () => {
    showScreen('screen-result');
    generateReviewContent();
  });

  document.getElementById('copy-review-btn').addEventListener('click', copyReviewToClipboard);
  document.getElementById('submit-google-btn').addEventListener('click', openGoogleReview);

  // Admin screen togglers
  document.getElementById('admin-toggle-btn').addEventListener('click', () => {
    showScreen('screen-admin');
  });

  document.getElementById('close-admin').addEventListener('click', () => {
    showScreen('screen-welcome');
  });

  // Settings submit / actions
  document.getElementById('admin-settings-form').addEventListener('submit', saveAdminSettings);
  document.getElementById('reset-settings-btn').addEventListener('click', resetSettings);

  // QR Code download action
  document.getElementById('download-qr-btn').addEventListener('click', () => {
    const canvas = document.querySelector('#qr-code-display canvas');
    if (!canvas) {
      alert('QR Code image not generated yet.');
      return;
    }
    const link = document.createElement('a');
    link.download = `${config.clinicName.replace(/\s+/g, '_')}_GoogleReview_QR.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  });
});
