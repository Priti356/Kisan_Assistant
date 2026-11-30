import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Mic, 
  Stethoscope, 
  TrendingUp, 
  CloudSun, 
  Lightbulb, 
  History as HistoryIcon, 
  ArrowRight, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  Droplets, 
  Wind, 
  Calendar,
  AlertTriangle,
  ChevronRight,
  TrendingDown,
  Minus,
  CheckCircle2
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { assistantService } from '../services/assistantService';
import { MandiPriceItem, ConsultationHistoryItem, AssistantHealth } from '../types';
import VoiceMicButton from '../components/common/VoiceMicButton';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';

const Dashboard: React.FC = () => {
  const { t, language, currentLanguage } = useLanguage();
  const navigate = useNavigate();

  const [topMandi, setTopMandi] = useState<MandiPriceItem[]>([]);
  const [recentConsultations, setRecentConsultations] = useState<ConsultationHistoryItem[]>([]);
  const [health, setHealth] = useState<AssistantHealth | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const { isListening, startListening, stopListening, transcript, isSupported } = useSpeechRecognition(currentLanguage.speechLocale);
  const { speak, stop: stopSpeaking, isSpeaking } = useSpeechSynthesis(currentLanguage.speechLocale);
  const [speakingId, setSpeakingId] = useState<number | null>(null);

  useEffect(() => {
    async function loadDashboardData() {
      try {
        setLoading(true);
        const [mandiRes, historyRes, healthRes] = await Promise.allSettled([
          assistantService.getMandiPrices({ limit: 4 }),
          assistantService.getHistory(5),
          assistantService.getHealth(),
        ]);

        if (mandiRes.status === 'fulfilled') {
          setTopMandi(mandiRes.value.data);
        }
        if (historyRes.status === 'fulfilled') {
          setRecentConsultations(historyRes.value);
        }
        if (healthRes.status === 'fulfilled') {
          setHealth(healthRes.value);
        }
      } catch (err) {
        console.warn('Dashboard data fetch error', err);
      } finally {
        setLoading(false);
      }
    }
    loadDashboardData();
  }, []);

  // When farmer speaks directly from Dashboard card, route to assistant with query
  useEffect(() => {
    if (transcript && !isListening) {
      navigate('/assistant', { state: { initialQuery: transcript, isVoice: true } });
    }
  }, [transcript, isListening, navigate]);

  const handleToggleSpeak = (item: ConsultationHistoryItem) => {
    if (speakingId === item.id && isSpeaking) {
      stopSpeaking();
      setSpeakingId(null);
    } else {
      setSpeakingId(item.id);
      speak(item.response_text, () => setSpeakingId(null));
    }
  };

  const currentDateStr = new Date().toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="space-y-8">
      
      {/* 1. Welcome Header Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-800 via-emerald-700 to-green-800 text-white p-6 sm:p-8 shadow-lg">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900/60 border border-emerald-400/30 text-emerald-200 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
              <span>{health?.gemini_configured ? 'Google Gemini AI Live' : 'Agri-Expert Heuristic Engine Active'}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
              {t.welcomeFarmer}
            </h1>
            <p className="text-xs sm:text-sm text-emerald-100 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-emerald-300" />
              <span>{currentDateStr}</span>
              <span>•</span>
              <span>रबी सीजन फसल निगरानी (Rabi Season)</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/assistant"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-white text-emerald-900 font-extrabold text-sm hover:bg-emerald-50 transition-all shadow-md active:scale-95"
            >
              <Mic className="w-5 h-5 text-emerald-600 animate-pulse" />
              <span>{t.askWithVoiceBtn}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Top Interactive Cards: Voice Assistant & Crop Doctor */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Voice Assistant Card */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-6">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-xl bg-emerald-50 text-emerald-700">
                  <Mic className="w-5 h-5" />
                </span>
                <h3 className="font-extrabold text-lg text-slate-900">{t.navAssistant}</h3>
              </div>
              <p className="text-xs text-slate-500">
                {language === 'hi' 
                  ? 'अपनी भाषा में बोलें और तुरंत खाद, सिंचाई या रोग की सलाह पाएं।'
                  : 'Speak your farming query in Hindi or English for immediate scientific guidance.'}
              </p>
            </div>
            <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
              Voice-First
            </span>
          </div>

          <div className="flex flex-col items-center justify-center py-4 bg-emerald-50/50 rounded-2xl border border-emerald-100/80">
            <VoiceMicButton
              isListening={isListening}
              onStart={startListening}
              onStop={stopListening}
              disabled={!isSupported}
              size="md"
              label={isListening ? t.micListening : t.micStart}
            />
            {transcript && (
              <p className="mt-2 text-xs text-emerald-800 font-semibold italic max-w-xs text-center">
                "{transcript}"
              </p>
            )}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
            <span className="text-slate-500">Web Speech API • 8 Languages</span>
            <Link to="/assistant" className="font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1">
              <span>पूरा चैट खोलें</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Crop Doctor Card */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-6">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-xl bg-teal-50 text-teal-700">
                  <Stethoscope className="w-5 h-5" />
                </span>
                <h3 className="font-extrabold text-lg text-slate-900">{t.navCropDoctor}</h3>
              </div>
              <p className="text-xs text-slate-500">
                {language === 'hi'
                  ? 'पत्तियों या तने की फोटो अपलोड करके रोग की पहचान और सटीक कीटनाशक खुराक जानें।'
                  : 'Upload plant imagery or describe symptoms to identify diseases and ICAR dosage.'}
              </p>
            </div>
            <span className="bg-teal-100 text-teal-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
              AI Vision
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-teal-600/10 text-teal-700 flex items-center justify-center flex-shrink-0">
              <Stethoscope className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-sm text-slate-800">
                {language === 'hi' ? 'फसल पत्ता जांच' : 'Crop Leaf Diagnostic'}
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                गेहूं पीला रतुआ, सरसों माहू, टमाटर झुलसा एवं कपास गुलाबी सुंडी का त्वरित निदान।
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
            <span className="text-slate-500">फोटो एवं लक्षण डायग्नोसिस</span>
            <Link 
              to="/crop-doctor" 
              className="font-bold text-teal-700 hover:text-teal-800 flex items-center gap-1"
            >
              <span>क्रॉप डॉक्टर खोलें</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

      </div>

      {/* 3. Secondary Row: Weather Card & Farming Tips Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Weather Card */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-amber-50 text-amber-700">
                <CloudSun className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-slate-900">
                  {language === 'hi' ? 'मौसम एवं स्प्रे स्थिति' : 'Weather & Spray Suitability'}
                </h3>
                <p className="text-xs text-slate-400">उत्तर भारत कृषि क्षेत्र (North Plains Region)</p>
              </div>
            </div>
            <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold px-2.5 py-1 rounded-full">
              स्प्रे अनुकूल
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-100 text-center">
            <div>
              <div className="text-2xl font-black text-slate-900">22°C</div>
              <div className="text-[11px] text-slate-500 mt-0.5">तापमान (Temp)</div>
            </div>
            <div className="border-x border-slate-200">
              <div className="text-2xl font-black text-slate-900 flex items-center justify-center gap-1">
                <Droplets className="w-4 h-4 text-sky-500" /> 58%
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">नमी (Humidity)</div>
            </div>
            <div>
              <div className="text-2xl font-black text-slate-900 flex items-center justify-center gap-1">
                <Wind className="w-4 h-4 text-emerald-500" /> 7 km/h
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">हवा (Wind)</div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200/70 text-xs text-emerald-900 space-y-1">
            <div className="font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>कीटनाशक छिड़काव सलाह:</span>
            </div>
            <p className="text-emerald-800/90 leading-relaxed">
              आज सुबह 10:00 से दोपहर 2:00 बजे तक हवा की गति शांत रहेगी। गेहूं व सरसों में कीटनाशक छिड़काव के लिए मौसम उपयुक्त है।
            </p>
          </div>
        </div>

        {/* Farming Tips Card */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-amber-50 text-amber-700">
                <Lightbulb className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-slate-900">
                  {language === 'hi' ? 'आज की कृषि सलाह एवं टिप्स' : 'Daily Agronomy Tips'}
                </h3>
                <p className="text-xs text-slate-400">ICAR वैज्ञानिक अनुशंसा</p>
              </div>
            </div>
            <span className="bg-amber-100 text-amber-900 text-xs font-bold px-2.5 py-1 rounded-full">
              महत्वपूर्ण
            </span>
          </div>

          <div className="space-y-3">
            <div className="p-3.5 rounded-2xl bg-amber-50/60 border border-amber-200/60 space-y-1">
              <div className="text-xs font-bold text-amber-950 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-700" />
                <span>यूरिया का अत्यधिक उपयोग रोकें (Avoid Excess Urea)</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                केवल यूरिया देने से फसल में कीड़े और फंगस तेजी से फैलते हैं। NPK 4:2:1 का अनुपात रखें और साथ में जिंक सल्फेट अवश्य दें।
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-emerald-50/60 border border-emerald-200/60 space-y-1">
              <div className="text-xs font-bold text-emerald-950 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
                <span>नीम तेल जैविक सुरक्षा (Organic Neem Protection)</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                शुरुआती अवस्था में 5ml नीम का तेल (1500 PPM) प्रति लीटर पानी में स्प्रे करने से माहू एवं सफेद मक्खी का 80% नियंत्रण होता है।
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* 4. Bottom Row: Recent Conversations & Live Mandi Rates */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Recent Conversations Card (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700">
                  <HistoryIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-slate-900">
                    {language === 'hi' ? 'हालिया बातचीत (Recent Conversations)' : 'Recent Conversations'}
                  </h3>
                  <p className="text-xs text-slate-400">SQLite डेटाबेस में सुरक्षित</p>
                </div>
              </div>
              <Link to="/history" className="text-xs font-bold text-emerald-700 hover:text-emerald-800">
                सभी देखें →
              </Link>
            </div>

            {loading ? (
              <div className="space-y-3 py-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-16 bg-slate-100 rounded-2xl animate-pulse" />
                ))}
              </div>
            ) : recentConsultations.length > 0 ? (
              <div className="space-y-3">
                {recentConsultations.map((item) => {
                  const isThisSpeaking = speakingId === item.id && isSpeaking;
                  return (
                    <div
                      key={item.id}
                      className="p-3.5 rounded-2xl border border-slate-100 hover:border-emerald-200 bg-slate-50/60 hover:bg-emerald-50/30 transition-all flex items-center justify-between gap-3"
                    >
                      <div className="space-y-0.5 max-w-[80%]">
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-slate-900 text-xs sm:text-sm line-clamp-1">
                            {item.query_text}
                          </h4>
                          {item.audio_input && (
                            <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.2 rounded-full font-bold">
                              Voice
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 line-clamp-1">
                          {item.response_text}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleToggleSpeak(item)}
                        className={`p-2 rounded-xl text-xs font-bold transition-colors ${
                          isThisSpeaking
                            ? 'bg-rose-100 text-rose-700'
                            : 'bg-white border border-slate-200 text-slate-600 hover:text-emerald-700'
                        }`}
                        title="Listen to response"
                      >
                        {isThisSpeaking ? (
                          <VolumeX className="w-4 h-4 text-rose-600" />
                        ) : (
                          <Volume2 className="w-4 h-4 text-emerald-600" />
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="py-8 text-center text-slate-500 space-y-2">
                <p className="text-sm font-semibold">कोई हालिया परामर्श नहीं मिला।</p>
                <Link to="/assistant" className="text-xs text-emerald-700 font-bold underline">
                  वॉयस असिस्टेंट से पहला सवाल पूछें →
                </Link>
              </div>
            )}
          </div>

          <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
            <span>आवाज में उत्तर सुनने के लिए स्पीकर बटन दबाएं</span>
            <Link to="/history" className="text-emerald-700 font-semibold hover:underline">
              पूरा इतिहास →
            </Link>
          </div>
        </div>

        {/* Live Mandi Preview (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-slate-900">{t.mandiRateTitle}</h3>
                  <p className="text-xs text-slate-400">दैनिक APMC मॉडल भाव</p>
                </div>
              </div>
              <Link to="/mandi" className="text-xs font-bold text-emerald-700 hover:text-emerald-800">
                {t.viewAllMandi} →
              </Link>
            </div>

            <div className="space-y-2.5">
              {topMandi.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between"
                >
                  <div>
                    <h5 className="font-bold text-xs sm:text-sm text-slate-900">{item.commodity}</h5>
                    <p className="text-[11px] text-slate-500">{item.market} ({item.state})</p>
                  </div>
                  <div className="text-right">
                    <span className="font-extrabold text-slate-900 text-sm">
                      ₹{item.modal_price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] text-slate-400 block">/क्विंटल</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-slate-100">
            <Link
              to="/mandi"
              className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>सभी 21+ मंडियों के भाव देखें</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Dashboard;
