import React from 'react';
import { HelpCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface QuickPromptChipsProps {
  onSelectPrompt: (prompt: string) => void;
}

const QuickPromptChips: React.FC<QuickPromptChipsProps> = ({ onSelectPrompt }) => {
  const { language, t } = useLanguage();

  const promptsByLanguage: Record<string, string[]> = {
    hi: [
      'गेहूं की फसल में पीलापन आ रहा है, क्या उपाय करें?',
      'सरसों में माहू (चेपा) कीट का तुरंत जैविक उपचार?',
      'कपास में गुलाबी सुंडी नियंत्रण के लिए कौन सी दवा स्प्रे करें?',
      'आज पंजाब और मध्यप्रदेश की मंडियों में गेहूं का क्या भाव है?',
      'बुवाई के समय DAP और यूरिया की सही मात्रा प्रति एकड़?',
      'पीएम किसान सम्मान निधि की 19वीं किस्त का स्टेटस कैसे देखें?',
    ],
    en: [
      'Wheat leaves are turning yellow, what is the remedy?',
      'Organic treatment for aphids in mustard crop?',
      'How to control pink bollworm in cotton?',
      'What are today\'s wheat mandi prices in Punjab and MP?',
      'Recommended DAP and Urea dosage per acre for Rabi crops?',
      'How to check PM-Kisan Samman Nidhi installment status?',
    ],
    pa: [
      'ਕਣਕ ਦੇ ਪੱਤੇ ਪੀਲੇ ਪੈ ਰਹੇ ਹਨ, ਕੀ ਇਲਾਜ ਕਰੀਏ?',
      'ਸਰ੍ਹੋਂ ਦੇ ਚੇਪੇ ਦਾ ਜੈਵਿਕ ਹੱਲ ਦੱਸੋ?',
      'ਨਰਮੇ ਵਿੱਚ ਗੁਲਾਬੀ ਸੁੰਡੀ ਦੀ ਰੋਕਥਾਮ ਕਿਵੇਂ ਕਰੀਏ?',
      'ਅੱਜ ਪੰਜਾਬ ਦੀਆਂ ਮੰਡੀਆਂ ਵਿੱਚ ਬਾਸਮਤੀ ਝੋਨੇ ਦਾ ਭਾਅ ਕੀ ਹੈ?',
    ],
    mr: [
      'कापसावर बोंडअळी नियंत्रणासाठी कोणता फवारा मारावा?',
      'सोयाबीनवरील पिवळा मोझॅक रोगावर काय उपाय करावा?',
      'आज लासलगाव मार्केटमध्ये कांद्याचे काय भाव आहेत?',
      'गहू पिकाला खताची पहिली मात्रा कधी द्यावी?',
    ],
    te: [
      'పత్తిలో గులాబీ రంగు పురుగు నివారణకు ఏ మందు పిచికారీ చేయాలి?',
      'వరిలో అగ్గితెగులు నివారణ మార్గాలు ఏమిటి?',
      'ఈరోజు మార్కెట్లో మిర్చి ధరలు ఎలా ఉన్నాయి?',
    ],
    ta: [
      'நெல் பயிரில் தண்டு துளைப்பான் பூச்சியை கட்டுப்படுத்துவது எப்படி?',
      'கரும்பு பயிருக்கு உர அளவு எவ்வளவு கொடுக்க வேண்டும்?',
      'இன்றைய தக்காளி மண்டி விலை என்ன?',
    ],
    gu: [
      'કપાસમાં ગુલાબી ઈયળ માટે શું ઉપાય કરવો?',
      'જીરુંના પાકમાં ચરમી રોગનું નિયંત્રણ કેવી રીતે કરવું?',
      'આજના રાજકોટ યાર્ડમાં કપાસના ભાવ શું છે?',
    ],
    bn: [
      'ধানের জমিতে পাতা মোড়ানো পোকা দমনের উপায় কি?',
      'আলু গাছে নাবি ধসা রোগের ওষুধ কি?',
      'আজকের পাইকারি বাজারে পাটের দর কত?',
    ],
  };

  const list = promptsByLanguage[language] || promptsByLanguage.hi;

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
        <HelpCircle className="w-3.5 h-3.5 text-emerald-600" />
        <span>{t.quickQuestions}:</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {list.map((prompt, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => onSelectPrompt(prompt)}
            className="text-xs sm:text-sm bg-white hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 font-medium px-3.5 py-2 rounded-xl border border-slate-200 hover:border-emerald-300 transition-all shadow-sm text-left active:scale-98"
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickPromptChips;
