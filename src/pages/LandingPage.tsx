import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Sprout, 
  Mic, 
  Stethoscope, 
  TrendingUp, 
  ShieldCheck, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  PhoneCall, 
  Languages, 
  Cpu, 
  CloudSun,
  Activity,
  Play
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import LanguageSelector from '../components/common/LanguageSelector';
import Footer from '../components/common/Footer';

const LandingPage: React.FC = () => {
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  const features = [
    {
      icon: Mic,
      color: 'from-emerald-500 to-green-600',
      title: language === 'hi' ? 'बहुभाषी वॉयस असिस्टेंट' : 'Multilingual Voice AI',
      description: language === 'hi'
        ? 'हिन्दी, अंग्रेजी सहित 8 भारतीय भाषाओं में बोलकर फसल रोग, खाद और सिंचाई की वैज्ञानिक सलाह पाएं।'
        : 'Speak naturally in Hindi, English, or regional languages to receive immediate, certified agronomy advice.'
    },
    {
      icon: Stethoscope,
      color: 'from-teal-500 to-emerald-600',
      title: language === 'hi' ? 'क्रॉप डॉक्टर (रोग डायग्नोसिस)' : 'Crop Doctor Diagnostic',
      description: language === 'hi'
        ? 'पत्तियों या फसल की फोटो अपलोड करें अथवा लक्षण बताएं। एआई तुरंत रोग पहचानकर सही रासायनिक व जैविक दवा बताएगा।'
        : 'Upload leaf imagery or describe symptoms for instant disease detection, severity rating, and ICAR dosage.'
    },
    {
      icon: TrendingUp,
      color: 'from-amber-500 to-orange-600',
      title: language === 'hi' ? 'लाइव APMC मंडी भाव' : 'Live APMC Mandi Intelligence',
      description: language === 'hi'
        ? 'पंजाब, मध्य प्रदेश, महाराष्ट्र, यूपी सहित देश भर की प्रमुख कृषि मंडियों के आज के मॉडल व अधिकतम भाव जानें।'
        : 'Monitor verified daily modal and maximum rates across major agricultural markets in India.'
    },
    {
      icon: CloudSun,
      color: 'from-sky-500 to-blue-600',
      title: language === 'hi' ? 'मौसम एवं सामयिक सलाह' : 'Weather & Farming Calendar',
      description: language === 'hi'
        ? 'तापमान, वर्षा और आर्द्रता के अनुसार कीटनाशक छिड़काव के सर्वोत्तम समय और रबी/खरीफ की वैज्ञानिक गाइडलाइन।'
        : 'Actionable spray timing advisories and seasonal nutrient management tailored to your local climate.'
    }
  ];

  const steps = [
    {
      step: '01',
      title: language === 'hi' ? 'माइक दबाएं या फोटो अपलोड करें' : 'Speak or Upload Photo',
      desc: language === 'hi' ? 'अपनी मातृभाषा में बोलें या प्रभावित फसल की फोटो अपलोड करें।' : 'Tap the microphone in Hindi/English or upload a leaf photo.'
    },
    {
      step: '02',
      title: language === 'hi' ? 'एआई द्वारा तत्काल विश्लेषण' : 'Instant AI Agronomic Analysis',
      desc: language === 'hi' ? 'Google Gemini AI और कृषि वैज्ञानिक डेटाबेस तुरंत समस्या की पहचान करता है।' : 'Powered by Google Gemini and verified ICAR agricultural knowledge.'
    },
    {
      step: '03',
      title: language === 'hi' ? 'सटीक दवा एवं आवाज में उत्तर' : 'Certified Remedy & Spoken Audio',
      desc: language === 'hi' ? 'दवा की सही मात्रा (मिली/लीटर) जानें और उत्तर को आवाज में सुनें।' : 'Get certified dosages and listen to the recommendation read aloud.'
    }
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans">
      
      {/* Landing Navbar */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-emerald-600 to-green-500 flex items-center justify-center text-white shadow-md shadow-emerald-600/20 group-hover:scale-105 transition-transform">
              <Sprout className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl text-slate-900 tracking-tight">
                  Kisan<span className="text-emerald-600">Voice</span>
                </span>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                  AI
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium">Empowering Indian Farmers</p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <a href="#features" className="hover:text-emerald-600 transition-colors">
              {language === 'hi' ? 'सुविधाएं' : 'Features'}
            </a>
            <a href="#how-it-works" className="hover:text-emerald-600 transition-colors">
              {language === 'hi' ? 'यह कैसे काम करता है' : 'How It Works'}
            </a>
            <Link to="/mandi" className="hover:text-emerald-600 transition-colors">
              {language === 'hi' ? 'मंडी भाव' : 'Mandi Rates'}
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSelector />
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md shadow-emerald-600/25 transition-all active:scale-95"
            >
              <span>{language === 'hi' ? 'डैशबोर्ड खोलें' : 'Launch Dashboard'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-32 bg-gradient-to-b from-emerald-50/60 via-white to-white">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-emerald-200/30 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100/80 border border-emerald-300/60 text-emerald-900 text-xs sm:text-sm font-bold">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>{language === 'hi' ? 'भारत का पहला वॉयस-फर्स्ट स्मार्ट कृषि AI' : 'India\'s First Voice-First Smart Agriculture AI'}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.15]">
                {language === 'hi' ? (
                  <>
                    आपका स्मार्ट कृषि साथी <br />
                    <span className="text-emerald-600">अपनी आवाज में पाएं सलाह</span>
                  </>
                ) : (
                  <>
                    Your Smart <br />
                    <span className="text-emerald-600">Farming Companion</span>
                  </>
                )}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                {language === 'hi'
                  ? 'फसलों के रोग उपचार, खाद की सही मात्रा और आज के ताजा मंडी भाव अपनी स्थानीय भाषा में बोलकर जानें। भारतीय किसानों के लिए विशेष रूप से निर्मित।'
                  : 'Empowering Indian farmers with voice-activated AI advisory for crop health, precise chemical dosages, and real-time APMC Mandi commodity rates.'}
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link
                  to="/dashboard"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-base shadow-xl shadow-emerald-600/30 transition-all hover:scale-105 active:scale-95"
                >
                  <Sprout className="w-5 h-5" />
                  <span>{language === 'hi' ? 'शुरू करें (Get Started)' : 'Get Started'}</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>

                <Link
                  to="/assistant"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-bold text-base shadow-sm transition-all"
                >
                  <Mic className="w-5 h-5 text-emerald-600 animate-pulse" />
                  <span>{language === 'hi' ? 'वॉयस डेमो देखें' : 'Try Voice Demo'}</span>
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="pt-6 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-500 font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>ICAR & Agri-University Aligned</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>8 Regional Languages</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>100% Free for Farmers</span>
                </div>
              </div>
            </div>

            {/* Right Interactive Card Preview */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md bg-white rounded-3xl border border-slate-200/90 shadow-2xl p-6 space-y-6">
                
                {/* Simulated Floating Audio Query */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md">
                      <Mic className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm text-slate-900">Voice Assistant Demo</h4>
                      <p className="text-[11px] text-emerald-600 font-semibold">● Audio Live Engine</p>
                    </div>
                  </div>
                  <span className="bg-emerald-50 text-emerald-700 text-xs font-bold px-2.5 py-1 rounded-full">
                    हिन्दी
                  </span>
                </div>

                {/* Farmer Audio Wave Bubble */}
                <div className="p-4 rounded-2xl bg-emerald-600 text-white space-y-2 shadow-md shadow-emerald-600/20">
                  <div className="flex items-center justify-between text-xs text-emerald-200 font-medium">
                    <span>किसान का सवाल (Farmer Query):</span>
                    <span>0:04</span>
                  </div>
                  <p className="font-bold text-sm sm:text-base">
                    "गेहूं की पत्तियों पर पीला पाउडर दिख रहा है, क्या छिड़कें?"
                  </p>
                  <div className="flex items-center gap-1.5 pt-1">
                    {[40, 75, 55, 90, 60, 85, 45, 95, 70, 50, 80, 60].map((h, i) => (
                      <span 
                        key={i} 
                        className="w-1.5 bg-emerald-300 rounded-full animate-soundwave" 
                        style={{ height: `${h * 0.22}px`, animationDelay: `${i * 0.1}s` }}
                      />
                    ))}
                  </div>
                </div>

                {/* AI Structured Diagnosis */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-emerald-800 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-emerald-600" /> AI तत्काल समाधान (Diagnosis)
                    </span>
                    <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
                      पीला रतुआ (Yellow Rust)
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    उपाय: प्रोपिकोनाजोल 25% EC को <strong>1 मिली प्रति लीटर</strong> पानी में घोलकर तुरंत छिड़काव करें। 10 दिनों में निगरानी रखें।
                  </p>
                  <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-[11px] text-slate-500">
                    <span className="flex items-center gap-1 text-emerald-700 font-semibold">
                      <Play className="w-3 h-3 fill-emerald-700" /> आवाज में सुनें (Listen)
                    </span>
                    <span>सत्यापित कृषि सलाह</span>
                  </div>
                </div>

                {/* Jump in CTA */}
                <button
                  onClick={() => navigate('/assistant')}
                  className="w-full py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <span>खुद आजमाएं (Try Live in Voice Assistant)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 bg-slate-50 border-t border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider bg-emerald-100 px-3 py-1 rounded-full">
              SaaS Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {language === 'hi' ? 'आधुनिक कृषि तकनीक की संपूर्ण सुविधाएं' : 'Powerful Tools for Modern Agriculture'}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              {language === 'hi' 
                ? 'बीज से बाजार तक, किसान को हर कदम पर सटीक और वैज्ञानिक निर्णय लेने की शक्ति।'
                : 'From sowing to selling, smart digital tools built for higher yield and transparent pricing.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-emerald-300 transition-all flex flex-col justify-between space-y-4 group"
                >
                  <div className="space-y-4">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${feat.color} text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}>
                      <Icon className="w-6 h-6 stroke-[2.2]" />
                    </div>
                    <h3 className="font-extrabold text-lg text-slate-900 leading-snug">
                      {feat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                  <div className="pt-2 text-xs font-bold text-emerald-700 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>{language === 'hi' ? 'विवरण देखें' : 'Learn more'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider bg-emerald-100 px-3 py-1 rounded-full">
              Simple 3-Step Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {language === 'hi' ? 'यह कैसे काम करता है?' : 'How It Works'}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              {language === 'hi'
                ? 'किसान भाइयों के लिए बिना टाइप किए केवल आवाज में समाधान पाने की सरल प्रक्रिया।'
                : 'Designed for effortless accessibility without complicated forms or typing.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {steps.map((st, i) => (
              <div 
                key={i} 
                className="relative bg-slate-50 rounded-3xl p-8 border border-slate-200/80 space-y-4 text-center md:text-left"
              >
                <div className="text-4xl font-black text-emerald-600/40">{st.step}</div>
                <h3 className="text-xl font-bold text-slate-900">{st.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>

          {/* Quick CTA inside section */}
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-emerald-800 to-green-700 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="text-2xl sm:text-3xl font-extrabold">
                {language === 'hi' ? 'आज ही अपनी फसल को स्वस्थ बनाएं' : 'Ready to Elevate Your Farm Today?'}
              </h3>
              <p className="text-emerald-100 text-sm max-w-xl">
                {language === 'hi'
                  ? 'किसान वॉयस एआई का उपयोग करें और सही समय पर सही कृषि सलाह प्राप्त करें।'
                  : 'Get instant diagnosis, certified chemical and organic recipes, and today\'s mandi rates.'}
              </p>
            </div>
            <Link
              to="/dashboard"
              className="px-8 py-4 rounded-2xl bg-white text-emerald-900 hover:bg-emerald-50 font-extrabold text-sm sm:text-base shadow-lg transition-all flex-shrink-0 active:scale-95"
            >
              {language === 'hi' ? 'डैशबोर्ड में प्रवेश करें' : 'Launch Dashboard Now'}
            </Link>
          </div>

        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default LandingPage;
