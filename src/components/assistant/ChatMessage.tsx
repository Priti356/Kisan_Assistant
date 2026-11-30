import React, { useState } from 'react';
import { 
  User, 
  Volume2, 
  VolumeX, 
  Copy, 
  Check, 
  Mic, 
  Sparkles,
  ShieldCheck,
  Tag
} from 'lucide-react';
import { ChatMessage as ChatMessageType } from '../../types';
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis';
import { useLanguage } from '../../context/LanguageContext';

interface ChatMessageProps {
  message: ChatMessageType;
  onSuggestionClick?: (suggestion: string) => void;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message, onSuggestionClick }) => {
  const { currentLanguage, t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const { speak, stop, isSpeaking } = useSpeechSynthesis(currentLanguage.speechLocale);

  const isAssistant = message.sender === 'assistant';

  const handleCopy = () => {
    navigator.clipboard.writeText(message.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleToggleSpeak = () => {
    if (isSpeaking) {
      stop();
    } else {
      speak(message.text);
    }
  };

  return (
    <div className={`flex flex-col ${isAssistant ? 'items-start' : 'items-end'} mb-5`}>
      <div
        className={`max-w-[92%] sm:max-w-[80%] rounded-2xl p-4 sm:p-5 shadow-sm transition-all ${
          isAssistant
            ? 'bg-white border border-emerald-100 text-slate-800'
            : 'bg-emerald-600 text-white rounded-br-none shadow-emerald-600/20'
        }`}
      >
        {/* Header line */}
        <div className="flex items-center justify-between gap-3 mb-2 text-xs">
          <div className="flex items-center gap-1.5 font-semibold">
            {isAssistant ? (
              <>
                <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <Sparkles className="w-3 h-3" />
                </div>
                <span className="text-emerald-800">Kisan Voice AI</span>
                {message.isLiveAi ? (
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                    Gemini Live
                  </span>
                ) : (
                  <span className="bg-amber-100 text-amber-800 text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                    Agri Engine
                  </span>
                )}
              </>
            ) : (
              <>
                <User className="w-4 h-4 text-emerald-200" />
                <span className="text-emerald-100">किसान भाई</span>
                {message.isVoice && (
                  <span className="flex items-center gap-1 bg-emerald-700 text-emerald-100 text-[10px] px-1.5 py-0.5 rounded-full">
                    <Mic className="w-2.5 h-2.5" /> Voice
                  </span>
                )}
              </>
            )}
          </div>

          <span className={`text-[10px] ${isAssistant ? 'text-slate-400' : 'text-emerald-200'}`}>
            {message.timestamp}
          </span>
        </div>

        {/* Content text */}
        <div className="text-sm sm:text-base leading-relaxed whitespace-pre-line font-sans">
          {message.text}
        </div>

        {/* Category tag & action controls */}
        {isAssistant && (
          <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {message.category && (
                <span className="flex items-center gap-1 text-[11px] font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
                  <Tag className="w-3 h-3 text-emerald-600" />
                  {message.category.replace('_', ' ')}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleToggleSpeak}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                  isSpeaking
                    ? 'bg-rose-100 text-rose-700'
                    : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                }`}
                title="Speak recommendation"
              >
                {isSpeaking ? (
                  <>
                    <VolumeX className="w-3.5 h-3.5" />
                    <span>{t.stopAudio}</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>{t.playAudio}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleCopy}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
                title="Copy text"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Contextual Suggestions Chips */}
      {isAssistant && message.suggestions && message.suggestions.length > 0 && (
        <div className="mt-2.5 flex flex-wrap gap-1.5 max-w-[90%]">
          {message.suggestions.map((suggestion, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => onSuggestionClick && onSuggestionClick(suggestion)}
              className="text-xs bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-medium px-3 py-1.5 rounded-full border border-emerald-200 transition-colors text-left"
            >
              🌱 {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ChatMessage;
