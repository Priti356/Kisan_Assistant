import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  History as HistoryIcon, 
  Trash2, 
  Volume2, 
  VolumeX, 
  Search, 
  Mic, 
  Calendar, 
  Tag, 
  Filter, 
  AlertCircle, 
  ArrowRight,
  Sparkles,
  X,
  CheckCircle2
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { assistantService } from '../services/assistantService';
import { ConsultationHistoryItem } from '../types';
import LoadingSpinner from '../components/common/LoadingSpinner';
import AlertBanner from '../components/common/AlertBanner';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';

const History: React.FC = () => {
  const { t, currentLanguage, language } = useLanguage();
  const [historyItems, setHistoryItems] = useState<ConsultationHistoryItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Search & filter state
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showClearModal, setShowClearModal] = useState<boolean>(false);

  const { speak, stop: stopSpeaking, isSpeaking } = useSpeechSynthesis(currentLanguage.speechLocale);
  const [speakingId, setSpeakingId] = useState<number | null>(null);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await assistantService.getHistory(60);
      setHistoryItems(data);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to fetch conversation history';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleDeleteItem = async (id: number) => {
    try {
      await assistantService.deleteHistoryItem(id);
      setHistoryItems((prev) => prev.filter((item) => item.id !== id));
      if (speakingId === id) {
        stopSpeaking();
        setSpeakingId(null);
      }
      setSuccessMessage('परामर्श सफलतापूर्वक हटाया गया।');
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch {
      setError('Could not delete consultation record.');
    }
  };

  const handleConfirmClearAll = async () => {
    try {
      await assistantService.clearAllHistory();
      setHistoryItems([]);
      stopSpeaking();
      setSpeakingId(null);
      setShowClearModal(false);
      setSuccessMessage('संपूर्ण बातचीत इतिहास साफ कर दिया गया।');
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch {
      setError('Could not clear history records.');
    }
  };

  const handleToggleSpeak = (item: ConsultationHistoryItem) => {
    if (speakingId === item.id && isSpeaking) {
      stopSpeaking();
      setSpeakingId(null);
    } else {
      setSpeakingId(item.id);
      speak(item.response_text, () => setSpeakingId(null));
    }
  };

  const filteredItems = historyItems.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      item.query_text.toLowerCase().includes(query) ||
      item.response_text.toLowerCase().includes(query) ||
      (item.crop_name && item.crop_name.toLowerCase().includes(query));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* 1. Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-950 rounded-3xl p-6 sm:p-8 text-white shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-emerald-900/60 rounded-xl">
              <HistoryIcon className="w-6 h-6 text-emerald-400" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold">{t.navHistory}</h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            {language === 'hi'
              ? 'आपके द्वारा पूछे गए प्रश्नों एवं एआई सलाह का सुरक्षित इतिहास (SQLite Database)'
              : 'Secure local log of your consultations and AI recommendations'}
          </p>
        </div>

        {historyItems.length > 0 && (
          <button
            type="button"
            onClick={() => setShowClearModal(true)}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-rose-600/80 hover:bg-rose-700 text-white text-xs font-bold transition-all shadow-md active:scale-95 w-fit"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{t.clearHistory}</span>
          </button>
        )}
      </div>

      {successMessage && <AlertBanner type="success" message={successMessage} onClose={() => setSuccessMessage(null)} />}
      {error && <AlertBanner type="error" message={error} onClose={() => setError(null)} />}

      {/* 2. Search & Category Controls */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-4 sm:p-5 shadow-sm space-y-3">
        
        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="खोजें: प्रश्न, दवा का नाम, फसल या रोग (Search query, remedy, or crop)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {[
            { id: 'all', label: 'सभी (All)' },
            { id: 'crop_disease', label: 'फसल रोग (Disease)' },
            { id: 'fertilizer', label: 'उर्वरक/खाद (Fertilizer)' },
            { id: 'mandi_price', label: 'मंडी भाव (Mandi)' },
            { id: 'government_scheme', label: 'सरकारी योजना (Schemes)' },
            { id: 'general', label: 'सामान्य (General)' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

      </div>

      {/* 3. Conversations Feed / Skeleton Loaders */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-3xl p-6 border border-slate-100 space-y-3 animate-pulse">
              <div className="h-4 bg-slate-100 rounded-md w-1/4" />
              <div className="h-6 bg-slate-100 rounded-md w-3/4" />
              <div className="h-12 bg-slate-50 rounded-xl" />
            </div>
          ))}
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center text-slate-500 space-y-4 shadow-sm">
          <div className="w-16 h-16 rounded-3xl bg-slate-100 mx-auto flex items-center justify-center text-slate-400">
            <HistoryIcon className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-base text-slate-800">
              {searchQuery ? 'कोई परिणाम नहीं मिला' : 'अभी कोई बातचीत इतिहास नहीं है'}
            </h4>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              {searchQuery
                ? 'कृपया अन्य कीवर्ड खोजें या फिल्टर बदलें।'
                : 'वॉयस असिस्टेंट से बात करें। आपके सवाल और उत्तर यहां स्वतः सुरक्षित हो जाएंगे।'}
            </p>
          </div>
          <Link
            to="/assistant"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-md"
          >
            <Mic className="w-4 h-4" />
            <span>वॉयस असिस्टेंट खोलें</span>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredItems.map((item) => {
            const isThisSpeaking = speakingId === item.id && isSpeaking;
            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-sm hover:border-emerald-200 transition-all space-y-4"
              >
                {/* Meta details */}
                <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1 font-semibold text-slate-600">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.created_at}
                    </span>
                    {item.audio_input && (
                      <span className="bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Mic className="w-2.5 h-2.5 text-emerald-600" /> Voice Query
                      </span>
                    )}
                    <span className="bg-slate-100 text-slate-600 text-[10px] font-medium px-2 py-0.5 rounded-full">
                      {item.category.replace('_', ' ')}
                    </span>
                  </div>

                  <button
                    onClick={() => handleDeleteItem(item.id)}
                    className="p-1 text-slate-300 hover:text-rose-500 transition-colors"
                    title="Delete record"
                    aria-label="Delete history record"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Farmer Query */}
                <div className="bg-emerald-50/60 p-3.5 rounded-2xl border border-emerald-100/90">
                  <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wide block mb-0.5">
                    किसान का प्रश्न:
                  </span>
                  <p className="text-sm sm:text-base font-bold text-slate-900">{item.query_text}</p>
                </div>

                {/* AI Structured Advice */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide block">
                    एआई कृषि सलाह:
                  </span>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                    {item.response_text}
                  </p>
                </div>

                {/* Speaker playback */}
                <div className="pt-2 flex items-center justify-between text-xs text-slate-400">
                  <span>भाषा: {item.language}</span>
                  <button
                    type="button"
                    onClick={() => handleToggleSpeak(item)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold transition-colors ${
                      isThisSpeaking
                        ? 'bg-rose-100 text-rose-700'
                        : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                    }`}
                  >
                    {isThisSpeaking ? (
                      <>
                        <VolumeX className="w-3.5 h-3.5" />
                        <span>रोकें (Stop)</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>आवाज में सुनें (Listen)</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Confirmation Modal for Clearing History */}
      {showClearModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-sm w-full space-y-4 shadow-2xl">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <div className="text-center space-y-1">
              <h3 className="font-extrabold text-lg text-slate-900">
                क्या आप सारा इतिहास मिटाना चाहते हैं?
              </h3>
              <p className="text-xs text-slate-500">
                यह क्रिया वापस नहीं ली जा सकती। सभी पिछले परामर्श डेटाबेस से हटा दिए जाएंगे।
              </p>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowClearModal(false)}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 transition-colors"
              >
                रद्द करें
              </button>
              <button
                type="button"
                onClick={handleConfirmClearAll}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors shadow-md shadow-rose-600/30"
              >
                हाँ, मिटाएं
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default History;
