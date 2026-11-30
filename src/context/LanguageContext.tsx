import React, { createContext, useContext, useState, useEffect } from 'react';
import { LanguageCode, LanguageOption } from '../types';

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', speechLocale: 'hi-IN' },
  { code: 'en', name: 'English', nativeName: 'English', speechLocale: 'en-IN' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', speechLocale: 'pa-IN' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', speechLocale: 'mr-IN' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', speechLocale: 'te-IN' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', speechLocale: 'ta-IN' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', speechLocale: 'gu-IN' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', speechLocale: 'bn-IN' },
];

export interface TranslationDictionary {
  appName: string;
  appTagline: string;
  navHome: string;
  navDashboard: string;
  navAssistant: string;
  navCropDoctor: string;
  navMandi: string;
  navCrops: string;
  navHistory: string;
  navSettings: string;
  welcomeFarmer: string;
  micListening: string;
  micStart: string;
  micStop: string;
  micSpeakNow: string;
  micNotSupported: string;
  sendQuery: string;
  inputPlaceholder: string;
  heroHeading: string;
  heroSubheading: string;
  askWithVoiceBtn: string;
  mandiRateTitle: string;
  viewAllMandi: string;
  cropAdvisoryTitle: string;
  weatherTipsTitle: string;
  quickQuestions: string;
  clearHistory: string;
  aiResponding: string;
  spokenAudio: string;
  playAudio: string;
  stopAudio: string;
  filterByState: string;
  filterByCommodity: string;
  searchPlaceholder: string;
  implementedBadge: string;
  plannedBadge: string;
}

const TRANSLATIONS: Record<LanguageCode, TranslationDictionary> = {
  hi: {
    appName: 'किसान वॉयस एआई',
    appTagline: 'भारतीय किसानों के लिए आवाज आधारित स्मार्ट कृषि साथी',
    navHome: 'होम',
    navDashboard: 'डैशबोर्ड',
    navAssistant: 'वॉयस असिस्टेंट',
    navCropDoctor: 'क्रॉप डॉक्टर',
    navMandi: 'मंडी भाव',
    navCrops: 'फसल सलाह',
    navHistory: 'इतिहास',
    navSettings: 'सेटिंग्स',
    welcomeFarmer: 'नमस्ते, किसान भाई!',
    micListening: 'सुन रहा हूं... बोलिए',
    micStart: 'माइक दबाकर बोलें',
    micStop: 'बोलना समाप्त करें',
    micSpeakNow: 'अपनी भाषा में कोई भी कृषि सवाल पूछें',
    micNotSupported: 'इस ब्राउज़र में वॉयस रिकॉग्निशन उपलब्ध नहीं है। कृपया गूगल क्रोम का उपयोग करें।',
    sendQuery: 'पूछें',
    inputPlaceholder: 'फसल रोग, खाद, सिंचाई या मंडी भाव के बारे में पूछें...',
    heroHeading: 'अपनी आवाज से पाएं खेती की सटीक सलाह',
    heroSubheading: 'गेहूं, धान, कपास, सरसों सहित सभी फसलों के रोग उपचार, खाद की सही मात्रा और आज के ताजा मंडी भाव जानें।',
    askWithVoiceBtn: 'बोलकर पूछें',
    mandiRateTitle: 'आज के प्रमुख APMC मंडी भाव',
    viewAllMandi: 'सभी मंडियां देखें',
    cropAdvisoryTitle: 'फसल सुरक्षा एवं उत्पादन गाइड',
    weatherTipsTitle: 'मौसम एवं कृषि सलाह',
    quickQuestions: 'त्वरित सवाल',
    clearHistory: 'इतिहास साफ करें',
    aiResponding: 'किसान एआई विचार कर रहा है...',
    spokenAudio: 'आवाज में सुनें',
    playAudio: 'सुनें',
    stopAudio: 'रोकें',
    filterByState: 'राज्य चुनें',
    filterByCommodity: 'फसल/जिंस चुनें',
    searchPlaceholder: 'मंडी, जिला या फसल खोजें...',
    implementedBadge: 'सक्रिय एवं चालू',
    plannedBadge: 'आगामी सुविधा',
  },
  en: {
    appName: 'Kisan Voice AI',
    appTagline: 'AI-Powered Multilingual Voice Farming Assistant for Indian Farmers',
    navHome: 'Home',
    navDashboard: 'Dashboard',
    navAssistant: 'Voice Assistant',
    navCropDoctor: 'Crop Doctor',
    navMandi: 'Mandi Prices',
    navCrops: 'Crop Advisory',
    navHistory: 'History',
    navSettings: 'Settings',
    welcomeFarmer: 'Namaste, Farmer!',
    micListening: 'Listening... Please speak',
    micStart: 'Tap Mic to Speak',
    micStop: 'Stop Listening',
    micSpeakNow: 'Ask any farming query in your regional language',
    micNotSupported: 'Speech recognition is not supported in this browser. Please use Chrome.',
    sendQuery: 'Send Query',
    inputPlaceholder: 'Ask about crop diseases, fertilizers, irrigation, or mandi prices...',
    heroHeading: 'Instant Agricultural Advisory by Voice',
    heroSubheading: 'Get actionable diagnoses for pest attacks, optimal NPK fertilizer dosages, and real-time APMC Mandi commodity rates.',
    askWithVoiceBtn: 'Ask with Voice',
    mandiRateTitle: 'Real-Time APMC Mandi Rates',
    viewAllMandi: 'View All Markets',
    cropAdvisoryTitle: 'Crop Health & Cultivation Guide',
    weatherTipsTitle: 'Weather & Seasonal Advisory',
    quickQuestions: 'Quick Questions',
    clearHistory: 'Clear History',
    aiResponding: 'Kisan AI is analyzing your query...',
    spokenAudio: 'Listen to Response',
    playAudio: 'Listen',
    stopAudio: 'Stop',
    filterByState: 'Filter by State',
    filterByCommodity: 'Filter by Commodity',
    searchPlaceholder: 'Search market, district, or crop...',
    implementedBadge: 'Live & Implemented',
    plannedBadge: 'Planned Roadmap',
  },
  pa: {
    appName: 'ਕਿਸਾਨ ਵਾਇਸ ਏਆਈ',
    appTagline: 'ਭਾਰਤੀ ਕਿਸਾਨਾਂ ਲਈ ਆਵਾਜ਼ ਆਧਾਰਿਤ ਸਮਾਰਟ ਖੇਤੀ ਸਲਾਹਕਾਰ',
    navHome: 'ਮੁੱਖ ਪੰਨਾ',
    navDashboard: 'ਡੈਸ਼ਬੋਰਡ',
    navAssistant: 'ਵਾਇਸ ਅਸਿਸਟੈਂਟ',
    navCropDoctor: 'ਕ੍ਰੌਪ ਡਾਕਟਰ',
    navMandi: 'ਮੰਡੀ ਭਾਅ',
    navCrops: 'ਫ਼ਸਲ ਸਲਾਹ',
    navHistory: 'ਇਤਿਹਾਸ',
    navSettings: 'ਸੈਟਿੰਗਜ਼',
    welcomeFarmer: 'ਜੀ ਆਇਆਂ ਨੂੰ, ਕਿਸਾਨ ਵੀਰੋ!',
    micListening: 'ਸੁਣ ਰਿਹਾ ਹਾਂ... ਬੋਲੋ',
    micStart: 'ਮਾਈਕ ਦਬਾ ਕੇ ਬੋਲੋ',
    micStop: 'ਰੋਕੋ',
    micSpeakNow: 'ਆਪਣੀ ਭਾਸ਼ਾ ਵਿੱਚ ਖੇਤੀ ਬਾਰੇ ਸਵਾਲ ਪੁੱਛੋ',
    micNotSupported: 'ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਵਾਇਸ ਸਹਾਇਤਾ ਨਹੀਂ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਕਰੋਮ ਵਰਤੋ।',
    sendQuery: 'ਪੁੱਛੋ',
    inputPlaceholder: 'ਫ਼ਸਲੀ ਬਿਮਾਰੀਆਂ, ਖਾਦ ਜਾਂ ਮੰਡੀ ਭਾਅ ਬਾਰੇ ਪੁੱਛੋ...',
    heroHeading: 'ਆਵਾਜ਼ ਰਾਹੀਂ ਖੇਤੀ ਦੀ ਸਹੀ ਸਲਾਹ ਲਵੋ',
    heroSubheading: 'ਕਣਕ, ਝੋਨਾ, ਸਰ੍ਹੋਂ ਅਤੇ ਨਰਮੇ ਦੀਆਂ ਬਿਮਾਰੀਆਂ ਅਤੇ ਅੱਜ ਦੇ ਤਾਜ਼ਾ ਮੰਡੀ ਭਾਅ ਜਾਣੋ।',
    askWithVoiceBtn: 'ਬੋਲ ਕੇ ਪੁੱਛੋ',
    mandiRateTitle: 'ਅੱਜ ਦੇ ਮੰਡੀ ਭਾਅ',
    viewAllMandi: 'ਸਾਰੀਆਂ ਮੰਡੀਆਂ ਵੇਖੋ',
    cropAdvisoryTitle: 'ਫ਼ਸਲ ਸੁਰੱਖਿਆ ਗਾਈਡ',
    weatherTipsTitle: 'ਮੌਸਮ ਅਤੇ ਖੇਤੀ ਸਲਾਹ',
    quickQuestions: 'ਜ਼ਰੂਰੀ ਸਵਾਲ',
    clearHistory: 'ਇਤਿਹਾਸ ਸਾਫ਼ ਕਰੋ',
    aiResponding: 'ਕਿਸਾਨ ਏਆਈ ਸੋਚ ਰਿਹਾ ਹੈ...',
    spokenAudio: 'ਆਵਾਜ਼ ਸੁਣੋ',
    playAudio: 'ਸੁਣੋ',
    stopAudio: 'ਰੋਕੋ',
    filterByState: 'ਸੂਬਾ ਚੁਣੋ',
    filterByCommodity: 'ਫ਼ਸਲ ਚੁਣੋ',
    searchPlaceholder: 'ਮੰਡੀ ਜਾਂ ਫ਼ਸਲ ਲੱਭੋ...',
    implementedBadge: 'ਚਾਲੂ ਹੈ',
    plannedBadge: 'ਭਵਿੱਖ ਦੀ ਯੋਜਨਾ',
  },
  mr: {
    appName: 'किसान व्हॉईस एआय',
    appTagline: 'भारतीय शेतकऱ्यांसाठी व्हॉईस-आधारित स्मार्ट कृषी सहाय्यक',
    navHome: 'मुख्यपृष्ठ',
    navDashboard: 'डॅशबोर्ड',
    navAssistant: 'व्हॉईस असिस्टंट',
    navCropDoctor: 'क्रॉप डॉक्टर',
    navMandi: 'बाजार भाव',
    navCrops: 'पीक सल्ला',
    navHistory: 'इतिहास',
    navSettings: 'सेटिंग्ज',
    welcomeFarmer: 'नमस्ते, शेतकरी मित्र!',
    micListening: 'ऐकत आहे... बोला',
    micStart: 'माइक दाबून बोला',
    micStop: 'थांबवा',
    micSpeakNow: 'तुमच्या भाषेत कोणताही शेतीविषयक प्रश्न विचारा',
    micNotSupported: 'या ब्राउझरमध्ये व्हॉईस सुविधा उपलब्ध नाही. कृपया क्रोम वापरा.',
    sendQuery: 'विचारा',
    inputPlaceholder: 'पीक रोग, खते, पाणी किंवा बाजार भावाबाबत विचारा...',
    heroHeading: 'आपल्या आवाजाने मिळवा अचूक शेती सल्ला',
    heroSubheading: 'कापूस, सोयाबीन, कांदा, गहू पिकांवरील रोग व कीड नियंत्रण आणि थेट कृषी उत्पन्न बाजार समितीचे भाव.',
    askWithVoiceBtn: 'बोलून विचारा',
    mandiRateTitle: 'आजचे कृषी उत्पन्न बाजार समिती भाव',
    viewAllMandi: 'सर्व बाजार बघा',
    cropAdvisoryTitle: 'पीक संरक्षण मार्गदर्शक',
    weatherTipsTitle: 'हवामान व शेती सल्ला',
    quickQuestions: 'जलद प्रश्न',
    clearHistory: 'इतिहास साफ करा',
    aiResponding: 'किसान एआय विश्लेषण करत आहे...',
    spokenAudio: 'आवाजात ऐका',
    playAudio: 'ऐका',
    stopAudio: 'थांबवा',
    filterByState: 'राज्य निवडा',
    filterByCommodity: 'पीक निवडा',
    searchPlaceholder: 'बाजार, जिल्हा किंवा पीक शोधा...',
    implementedBadge: 'सक्रिय सुविधा',
    plannedBadge: 'नियोजित सुविधा',
  },
  te: {
    appName: 'కిసాన్ వాయిస్ AI',
    appTagline: 'భారతీయ రైతుల కోసం వాయిస్ ఆధారిత వ్యవసాయ సహాయకుడు',
    navHome: 'హోమ్',
    navDashboard: 'డ్యాష్‌బోర్డ్',
    navAssistant: 'వాయిస్ అసిస్టెంట్',
    navCropDoctor: 'క్రాప్ డాక్టర్',
    navMandi: 'మార్కెట్ ధరలు',
    navCrops: 'పంట సలహాలు',
    navHistory: 'చరిత్ర',
    navSettings: 'సెట్టింగ్‌లు',
    welcomeFarmer: 'నమస్కారం, రైతు మిత్రమా!',
    micListening: 'వింటున్నాను... మాట్లాడండి',
    micStart: 'మైక్ నొక్కి మాట్లాడండి',
    micStop: 'ఆపండి',
    micSpeakNow: 'మీ భాషలో వ్యవసాయ ప్రశ్నలు అడగండి',
    micNotSupported: 'బ్రౌజర్‌లో వాయిస్ అందుబాటులో లేదు. దయచేసి Chrome ఉపయోగించండి.',
    sendQuery: 'అడగండి',
    inputPlaceholder: 'పంట తెగుళ్ళు, ఎరువులు లేదా మార్కెట్ ధరల గురించి అడగండి...',
    heroHeading: 'వాయిస్ ద్వారా కచ్చితమైన వ్యవసాయ సలహా',
    heroSubheading: 'పత్తి, వరి, మిర్చి మరియు ఇతర పంటల రక్షణ & తాజా మార్కెట్ ధరలు.',
    askWithVoiceBtn: 'మాట్లాడి అడగండి',
    mandiRateTitle: 'ఈరోజు మార్కెట్ యార్డ్ ధరలు',
    viewAllMandi: 'అన్ని మార్కెట్లను చూడండి',
    cropAdvisoryTitle: 'పంట సంరక్షణ గైడ్',
    weatherTipsTitle: 'వాతావరణ సలహాలు',
    quickQuestions: 'ముఖ్యమైన ప్రశ్నలు',
    clearHistory: 'చరిత్రను తొలగించు',
    aiResponding: 'కిసాన్ AI విశ్లేషిస్తోంది...',
    spokenAudio: 'వాయిస్ వినండి',
    playAudio: 'వినండి',
    stopAudio: 'ఆపండి',
    filterByState: 'రాష్ట్రం ఎంచుకోండి',
    filterByCommodity: 'పంట ఎంచుకోండి',
    searchPlaceholder: 'మార్కెట్ లేదా పంట కోసం వెతకండి...',
    implementedBadge: 'ప్రస్తుతం అందుబాటులో ఉంది',
    plannedBadge: 'రాబోయే ఫీచర్',
  },
  ta: {
    appName: 'கிசான் வாய்ஸ் AI',
    appTagline: 'இந்திய விவசாயிகளுக்கான குரல் வழி ஸ்மார்ட் வேளாண்மை உதவியாளர்',
    navHome: 'முகப்பு',
    navDashboard: 'டாஷ்போர்டு',
    navAssistant: 'குரல் உதவியாளர்',
    navCropDoctor: 'பயிர் மருத்துவர்',
    navMandi: 'மண்டி விலைகள்',
    navCrops: 'பயிர் ஆலோசனை',
    navHistory: 'வரலாறு',
    navSettings: 'அமைப்புகள்',
    welcomeFarmer: 'வணக்கம், விவசாய பெருமக்களே!',
    micListening: 'கேட்கிறது... பேசுங்கள்',
    micStart: 'மைக் அழுத்தி பேசவும்',
    micStop: 'நிறுத்து',
    micSpeakNow: 'உங்கள் மொழியில் விவசாய கேள்விகளைக் கேளுங்கள்',
    micNotSupported: 'உலாவி குரல் வசதியை ஆதரிக்கவில்லை. Chrome-ஐ பயன்படுத்தவும்.',
    sendQuery: 'கேளுங்கள்',
    inputPlaceholder: 'பயிர் நோய்கள், உரம் அல்லது சந்தை விலை குறித்து கேளுங்கள்...',
    heroHeading: 'குரல் மூலம் துல்லியமான விவசாய ஆலோசனைகள்',
    heroSubheading: 'நெல், கரும்பு, பருத்தி பயிர் நோய்கள் மற்றும் இன்றைய நேரடி மண்டி விலைகள்.',
    askWithVoiceBtn: 'பேசிக் கேளுங்கள்',
    mandiRateTitle: 'இன்றைய மண்டி விலைகள்',
    viewAllMandi: 'அனைத்து சந்தைகளும்',
    cropAdvisoryTitle: 'பயிர் பாதுகாப்பு வழிகாட்டி',
    weatherTipsTitle: 'வானிலை மற்றும் விவசாய ஆலோசனை',
    quickQuestions: 'முக்கிய கேள்விகள்',
    clearHistory: 'வரலாற்றை நீக்கு',
    aiResponding: 'கிசான் AI பரிசீலிக்கிறது...',
    spokenAudio: 'குரலில் கேளுங்கள்',
    playAudio: 'கேளுங்கள்',
    stopAudio: 'நிறுத்து',
    filterByState: 'மாநிலம் தேர்வு',
    filterByCommodity: 'பயிர் தேர்வு',
    searchPlaceholder: 'சந்தை அல்லது பயிர் தேடுங்கள்...',
    implementedBadge: 'செயலில் உள்ளது',
    plannedBadge: 'திட்டமிடப்பட்ட வசதி',
  },
  gu: {
    appName: 'કિસાન વોઇસ AI',
    appTagline: 'ભારતીય ખેડૂતો માટે અવાજ આધારિત સ્માર્ટ કૃષિ સહાયક',
    navHome: 'હોમ',
    navDashboard: 'ડેશબોર્ડ',
    navAssistant: 'વોઇસ આસિસ્ટન્ટ',
    navCropDoctor: 'ક્રોપ ડૉક્ટર',
    navMandi: 'માર્કેટ યાર્ડ ભાવ',
    navCrops: 'પાક સલાહ',
    navHistory: 'ઇતિહાસ',
    navSettings: 'સેટિંગ્સ',
    welcomeFarmer: 'નમસ્તે, ખેડૂત મિત્ર!',
    micListening: 'સાંભળી રહ્યો છું... બોલો',
    micStart: 'માઇક દબાવીને બોલો',
    micStop: 'બંધ કરો',
    micSpeakNow: 'તમારી ભાષામાં ખેતી સંબંધિત પ્રશ્ન પૂછો',
    micNotSupported: 'આ બ્રાઉઝરમાં વોઇસ સપોર્ટ નથી. કૃપા કરીને ક્રોમ વાપરો.',
    sendQuery: 'પૂછો',
    inputPlaceholder: 'પાક રોગ, ખાતર અથવા માર્કેટ ભાવ વિશે પૂછો...',
    heroHeading: 'તમારા અવાજથી મેળવો સચોટ ખેતી સલાહ',
    heroSubheading: 'કપાસ, મગફળી, જીરું, ઘઉંના રોગ નિયંત્રણ અને આજના તાજા APMC માર્કેટ ભાવ.',
    askWithVoiceBtn: 'બોલીને પૂછો',
    mandiRateTitle: 'આજના APMC માર્કેટ યાર્ડ ભાવ',
    viewAllMandi: 'તમામ માર્કેટ જુઓ',
    cropAdvisoryTitle: 'પાક સુરક્ષા માર્ગદર્શિકા',
    weatherTipsTitle: 'હવામાન અને ખેતી સલાહ',
    quickQuestions: 'ઝડપી પ્રશ્નો',
    clearHistory: 'ઇતિહાસ સાફ કરો',
    aiResponding: 'કિસાન AI વિચારી રહ્યું છે...',
    spokenAudio: 'અવાજમાં સાંભળો',
    playAudio: 'સાંભળો',
    stopAudio: 'રોકો',
    filterByState: 'રાજ્ય પસંદ કરો',
    filterByCommodity: 'પાક પસંદ કરો',
    searchPlaceholder: 'માર્કેટ અથવા પાક શોધો...',
    implementedBadge: 'ચાલુ છે',
    plannedBadge: 'આગામી યોજના',
  },
  bn: {
    appName: 'কিষাণ ভয়েস এআই',
    appTagline: 'ভারতীয় কৃষকদের জন্য ভয়েস-ভিত্তিক স্মার্ট কৃষি সহায়ক',
    navHome: 'হোম',
    navDashboard: 'ড্যাশবোর্ড',
    navAssistant: 'ভয়েস সহকারী',
    navCropDoctor: 'ক্রপ ডক্টর',
    navMandi: 'বাজার দর',
    navCrops: 'ফসল পরামর্শ',
    navHistory: 'ইতিহাস',
    navSettings: 'সেটিংস',
    welcomeFarmer: 'নমস্কার, কৃষক বন্ধু!',
    micListening: 'শুনছি... বলুন',
    micStart: 'মাইক চেপে বলুন',
    micStop: 'বন্ধ করুন',
    micSpeakNow: 'আপনার ভাষায় যেকোনো কৃষিসংক্রান্ত প্রশ্ন করুন',
    micNotSupported: 'এই ব্রাউজারে ভয়েস সমর্থিত নয়। ক্রোম ব্যবহার করুন।',
    sendQuery: 'জিজ্ঞাসা করুন',
    inputPlaceholder: 'ফসলের রোগবালাই, সার বা বাজার দর সম্পর্কে জানুন...',
    heroHeading: 'ভয়েসের মাধ্যমে জানুন সঠিক কৃষি পরামর্শ',
    heroSubheading: 'ধান, গম, পাট ও সবজি চাষের সঠিক সার এবং আজকের পাইকারি মান্ডি দর।',
    askWithVoiceBtn: 'ভয়েসে জিজ্ঞাসা করুন',
    mandiRateTitle: 'আজকের বাজার দর',
    viewAllMandi: 'সব বাজার দেখুন',
    cropAdvisoryTitle: 'ফসল সুরক্ষা গাইড',
    weatherTipsTitle: 'আবহাওয়া ও কৃষি পরামর্শ',
    quickQuestions: 'দ্রুত প্রশ্ন',
    clearHistory: 'ইতিহাস মুছুন',
    aiResponding: 'কিষাণ এআই বিশ্লেষণ করছে...',
    spokenAudio: 'ভয়েসে শুনুন',
    playAudio: 'শুনুন',
    stopAudio: 'থামুন',
    filterByState: 'রাজ্য নির্বাচন',
    filterByCommodity: 'ফসল নির্বাচন',
    searchPlaceholder: 'বাজার বা ফসল অনুসন্ধান করুন...',
    implementedBadge: 'সক্রিয় আছে',
    plannedBadge: 'পরিকল্পিত ফিচার',
  }
};

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  currentLanguage: LanguageOption;
  t: TranslationDictionary;
  supportedLanguages: LanguageOption[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<LanguageCode>(() => {
    const saved = localStorage.getItem('kisan_lang') as LanguageCode;
    return saved && TRANSLATIONS[saved] ? saved : 'hi';
  });

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    localStorage.setItem('kisan_lang', lang);
  };

  const currentLanguage = SUPPORTED_LANGUAGES.find(l => l.code === language) || SUPPORTED_LANGUAGES[0];
  const t = TRANSLATIONS[language] || TRANSLATIONS.hi;

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, currentLanguage, t, supportedLanguages: SUPPORTED_LANGUAGES }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
