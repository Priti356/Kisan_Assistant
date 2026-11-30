import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Send, 
  Trash2, 
  Volume2, 
  VolumeX, 
  Pause, 
  Play, 
  RotateCcw, 
  Sparkles, 
  Check, 
  AlertCircle, 
  HelpCircle, 
  Lock, 
  Radio, 
  Edit3, 
  XCircle, 
  CornerDownLeft,
  RefreshCw,
  Mic,
  MicOff,
  Activity
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { assistantService } from '../services/assistantService';
import { ChatMessage as ChatMessageType, LanguageCode } from '../types';
import QuickPromptChips from '../components/assistant/QuickPromptChips';
import AlertBanner from '../components/common/AlertBanner';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';

const VoiceAssistant: React.FC = () => {
  const { language, setLanguage, currentLanguage } = useLanguage();
  const location = useLocation();

  // Active language locale (Hindi hi-IN or English en-IN)
  const [activeVoiceLocale, setActiveVoiceLocale] = useState<'hi-IN' | 'en-IN'>(
    language === 'hi' ? 'hi-IN' : 'en-IN'
  );

  const [conversationId, setConversationId] = useState<string>(() => `kisan_conv_${Date.now()}`);
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [confirmedText, setConfirmedText] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [networkError, setNetworkError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textEditorRef = useRef<HTMLTextAreaElement>(null);

  // Web Speech API Recognition Hook
  const {
    isListening,
    transcript,
    interimTranscript,
    error: speechError,
    isSupported: isSpeechSupported,
    permissionDenied,
    startListening,
    stopListening,
    resetTranscript,
    setTranscript,
    setError: setSpeechError,
  } = useSpeechRecognition(activeVoiceLocale);

  // Web Speech API Synthesis Hook
  const {
    speak,
    stop: stopSpeaking,
    pause: pauseSpeaking,
    resume: resumeSpeaking,
    replay: replaySpeaking,
    isSpeaking,
    isPaused,
    speechState,
    isSupported: isTtsSupported,
  } = useSpeechSynthesis(activeVoiceLocale);

  // Active item being spoken aloud
  const [currentSpeakingId, setCurrentSpeakingId] = useState<string | null>(null);

  // Sync active language selector with locale
  const handleLanguageSelect = (lang: 'hi' | 'en') => {
    setLanguage(lang as LanguageCode);
    setActiveVoiceLocale(lang === 'hi' ? 'hi-IN' : 'en-IN');
    if (isListening) stopListening();
    if (isSpeaking) stopSpeaking();
  };

  // Sync live transcription into confirmedText editor so the user can edit anytime
  useEffect(() => {
    if (transcript) {
      setConfirmedText(transcript);
    }
  }, [transcript]);

  // Initial welcome message
  useEffect(() => {
    const greetingText =
      language === 'hi'
        ? 'नमस्ते किसान भाई! मैं किसान वॉयस एआई हूं। नीचे दिया गया हरा माइक बटन दबाकर अपनी भाषा में फसल रोग, खाद, सिंचाई या मंडी भाव के बारे में पूछें।'
        : 'Namaste, Farmer! I am Kisan Voice AI. Tap the microphone button below to ask any questions about crop diseases, fertilizer dosage, irrigation, or live mandi prices.';

    setMessages([
      {
        id: 'welcome-initial',
        sender: 'assistant',
        text: greetingText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        category: 'general',
        isLiveAi: false,
        suggestions: [
          language === 'hi' ? 'गेहूं में पीलापन कैसे ठीक करें?' : 'How to cure yellow rust in wheat?',
          language === 'hi' ? 'सरसों में चेपा कीट का जैविक नियंत्रण?' : 'Mustard aphid organic treatment?',
          language === 'hi' ? 'आज का मंडी भाव क्या है?' : "Today's Mandi commodity prices?"
        ]
      }
    ]);
  }, [language]);

  // Handle incoming query passed via router state (e.g. from dashboard)
  useEffect(() => {
    const stateObj = location.state as { initialQuery?: string; isVoice?: boolean } | null;
    if (stateObj && stateObj.initialQuery) {
      handleSendConfirmedQuery(stateObj.initialQuery, stateObj.isVoice ?? true);
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  // Scroll into view on new messages or processing
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isProcessing]);

  // Send confirmed text to the FastAPI /api/chat endpoint
  const handleSendConfirmedQuery = async (queryToSend: string, isFromVoice: boolean = false) => {
    const cleanQuery = queryToSend.trim();
    if (!cleanQuery || isProcessing || isListening) return;

    // Reset voice & error states
    setNetworkError(null);
    setSpeechError(null);
    if (isSpeaking) stopSpeaking();
    resetTranscript();
    setConfirmedText('');

    // Append user message to chat stream
    const userMsgId = `user-${Date.now()}`;
    const userMsg: ChatMessageType = {
      id: userMsgId,
      sender: 'user',
      text: cleanQuery,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isVoice: isFromVoice,
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsProcessing(true);

    try {
      // POST /api/chat endpoint invocation
      const chatResult = await assistantService.sendChat({
        message: cleanQuery,
        language: language,
        conversation_id: conversationId,
      });

      if (chatResult.conversation_id) {
        setConversationId(chatResult.conversation_id);
      }

      const aiMsgId = `ai-${Date.now()}`;
      const aiMsg: ChatMessageType = {
        id: aiMsgId,
        sender: 'assistant',
        text: chatResult.response,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        category: chatResult.detected_topic,
        isLiveAi: true,
        suggestions: [
          language === 'hi' ? 'जैविक कीटनाशक कैसे बनाएं?' : 'How to make organic neem spray?',
          language === 'hi' ? 'छिड़काव का सबसे सही समय क्या है?' : 'What is the optimal spray time?',
          language === 'hi' ? 'दवा के साथ सुरक्षा सावधानियां?' : 'Safety precautions with chemicals?'
        ]
      };

      setMessages((prev) => [...prev, aiMsg]);

      // Automatically speak the response aloud if farmer used voice
      if (isFromVoice || isTtsSupported) {
        setCurrentSpeakingId(aiMsgId);
        speak(chatResult.response, () => setCurrentSpeakingId(null));
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Network error communicating with Kisan Voice AI.';
      setNetworkError(msg);
    } finally {
      setIsProcessing(false);
    }
  };

  // Microphone toggle button click handler
  const handleToggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      if (isSpeaking) stopSpeaking();
      startListening();
    }
  };

  // Determine current interaction state for visual badge
  const getInteractionState = (): 'idle' | 'listening' | 'processing' | 'speaking' | 'error' => {
    if (speechError || networkError || permissionDenied) return 'error';
    if (isListening) return 'listening';
    if (isProcessing) return 'processing';
    if (isSpeaking) return 'speaking';
    return 'idle';
  };

  const currentState = getInteractionState();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* 1. Header Toolbar with Direct Language Switcher (Hindi & English) */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-4 sm:p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-emerald-50 text-emerald-700 rounded-xl">
              <Mic className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
              {language === 'hi' ? 'वॉयस असिस्टेंट (Voice Assistant)' : 'Voice Assistant'}
            </h1>
            
            {/* Real-time State Badge */}
            <span
              className={`text-xs font-bold px-2.5 py-0.5 rounded-full uppercase flex items-center gap-1 ${
                currentState === 'listening'
                  ? 'bg-rose-100 text-rose-700 animate-pulse'
                  : currentState === 'processing'
                  ? 'bg-amber-100 text-amber-800'
                  : currentState === 'speaking'
                  ? 'bg-sky-100 text-sky-800'
                  : currentState === 'error'
                  ? 'bg-red-100 text-red-800'
                  : 'bg-emerald-100 text-emerald-800'
              }`}
            >
              {currentState === 'listening' && <Radio className="w-3 h-3 animate-ping" />}
              {currentState === 'speaking' && <Volume2 className="w-3 h-3 animate-bounce" />}
              <span>{currentState}</span>
            </span>
          </div>

          <p className="text-xs text-slate-500 mt-1">
            {language === 'hi'
              ? 'Web Speech API आधारित आवाज पहचान (STT) व आवाज में उत्तर (TTS)'
              : 'Browser Web Speech API based speech recognition and text-to-speech'}
          </p>
        </div>

        {/* Language selector toggle: Hindi (hi-IN) and English (en-IN) */}
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
            <button
              type="button"
              onClick={() => handleLanguageSelect('hi')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeVoiceLocale === 'hi-IN'
                  ? 'bg-white text-emerald-800 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              aria-label="Switch to Hindi voice (hi-IN)"
            >
              <span>हिन्दी (hi-IN)</span>
              {activeVoiceLocale === 'hi-IN' && <Check className="w-3.5 h-3.5 text-emerald-600" />}
            </button>

            <button
              type="button"
              onClick={() => handleLanguageSelect('en')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeVoiceLocale === 'en-IN'
                  ? 'bg-white text-emerald-800 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              aria-label="Switch to English voice (en-IN)"
            >
              <span>English (en-IN)</span>
              {activeVoiceLocale === 'en-IN' && <Check className="w-3.5 h-3.5 text-emerald-600" />}
            </button>
          </div>

          {messages.length > 1 && (
            <button
              type="button"
              onClick={() => {
                stopSpeaking();
                setMessages([]);
                resetTranscript();
                setConfirmedText('');
              }}
              className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
              title="Clear conversation"
              aria-label="Clear chat"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* 2. Error & Permission Denied Banners */}
      {permissionDenied && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 text-amber-950 flex items-start gap-3 shadow-sm animate-fadeIn">
          <div className="p-2 bg-amber-200 rounded-xl text-amber-800 flex-shrink-0">
            <Lock className="w-5 h-5" />
          </div>
          <div className="space-y-1 text-xs sm:text-sm">
            <h4 className="font-bold text-amber-900">
              {language === 'hi' ? 'माइक्रोफोन की अनुमति आवश्यक है' : 'Microphone Permission Denied'}
            </h4>
            <p className="leading-relaxed">
              {language === 'hi'
                ? 'ब्राउज़र में बोलने के लिए माइक्रोफोन एक्सेस की आवश्यकता है। कृपया अपने ब्राउज़र के एड्रेस बार (URL) के पास बने ताले (Lock) या माइक आइकन पर क्लिक करके "Allow Microphone" चुनें, फिर पेज रीलोड करें।'
                : 'Microphone access is required for speech recognition. Please click the Lock icon next to the URL in your browser address bar and select "Allow", then reload the page.'}
            </p>
          </div>
        </div>
      )}

      {!isSpeechSupported && (
        <AlertBanner
          type="warning"
          message={
            language === 'hi'
              ? 'इस ब्राउज़र में Web Speech API उपलब्ध नहीं है। कृपया पूर्ण वॉयस अनुभव के लिए Google Chrome या Microsoft Edge का उपयोग करें। आप नीचे टेक्स्ट लिखकर भी पूछ सकते हैं।'
              : 'Web Speech API is not supported in this browser. Please use Chrome or Edge for full speech capabilities. You can still type your query below.'
          }
        />
      )}

      {speechError && !permissionDenied && (
        <AlertBanner
          type="error"
          message={speechError}
          onClose={() => setSpeechError(null)}
          actionText={language === 'hi' ? 'दोबारा बोलें' : 'Try Again'}
          onAction={startListening}
        />
      )}

      {networkError && (
        <AlertBanner
          type="error"
          message={networkError}
          onClose={() => setNetworkError(null)}
          actionText={language === 'hi' ? 'पुनः प्रयास करें' : 'Retry'}
          onAction={() => handleSendConfirmedQuery(confirmedText, false)}
        />
      )}

      {/* 3. Conversation Message Stream */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-4 sm:p-6 min-h-[380px] max-h-[540px] overflow-y-auto flex flex-col justify-between">
        <div className="space-y-5">
          {messages.map((msg) => {
            const isThisSpeaking = currentSpeakingId === msg.id && isSpeaking;
            const isThisPaused = currentSpeakingId === msg.id && isPaused;

            return (
              <div key={msg.id} className={`flex flex-col ${msg.sender === 'assistant' ? 'items-start' : 'items-end'}`}>
                <div
                  className={`max-w-[92%] sm:max-w-[85%] rounded-3xl p-4 sm:p-5 shadow-xs transition-all ${
                    msg.sender === 'assistant'
                      ? 'bg-slate-50/90 border border-slate-200/80 text-slate-900'
                      : 'bg-emerald-600 text-white rounded-br-none shadow-md shadow-emerald-600/20'
                  }`}
                >
                  {/* Bubble Header */}
                  <div className="flex items-center justify-between gap-3 mb-2 text-xs">
                    <span className="font-bold flex items-center gap-1.5">
                      {msg.sender === 'assistant' ? (
                        <>
                          <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-900 font-extrabold">Kisan Voice AI</span>
                          {msg.category && (
                            <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold">
                              {msg.category.replace('_', ' ')}
                            </span>
                          )}
                        </>
                      ) : (
                        <>
                          <span>किसान भाई</span>
                          {msg.isVoice && (
                            <span className="bg-emerald-700 text-emerald-100 text-[10px] px-1.5 py-0.2 rounded-full flex items-center gap-0.5">
                              <Mic className="w-2.5 h-2.5" /> Voice
                            </span>
                          )}
                        </>
                      )}
                    </span>
                    <span className={`text-[10px] ${msg.sender === 'assistant' ? 'text-slate-400' : 'text-emerald-200'}`}>
                      {msg.timestamp}
                    </span>
                  </div>

                  {/* Message Text */}
                  <p className="text-sm sm:text-base leading-relaxed whitespace-pre-line font-sans">
                    {msg.text}
                  </p>

                  {/* Voice Output Controls for Assistant Responses */}
                  {msg.sender === 'assistant' && (
                    <div className="mt-4 pt-3 border-t border-slate-200/60 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        
                        {/* Play / Pause / Resume Controls */}
                        {isThisSpeaking ? (
                          <button
                            type="button"
                            onClick={pauseSpeaking}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-100 text-amber-800 text-xs font-bold hover:bg-amber-200 transition-colors"
                            title="Pause speaking"
                          >
                            <Pause className="w-3.5 h-3.5" />
                            <span>विराम (Pause)</span>
                          </button>
                        ) : isThisPaused ? (
                          <button
                            type="button"
                            onClick={resumeSpeaking}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold hover:bg-emerald-200 transition-colors"
                            title="Resume speaking"
                          >
                            <Play className="w-3.5 h-3.5 fill-emerald-800" />
                            <span>जारी रखें (Resume)</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              setCurrentSpeakingId(msg.id);
                              speak(msg.text, () => setCurrentSpeakingId(null));
                            }}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 hover:bg-emerald-100 text-xs font-bold transition-colors border border-emerald-200"
                            title="Read response aloud"
                          >
                            <Volume2 className="w-3.5 h-3.5 text-emerald-700" />
                            <span>आवाज में सुनें (Listen)</span>
                          </button>
                        )}

                        {/* Stop Button */}
                        {(isThisSpeaking || isThisPaused) && (
                          <button
                            type="button"
                            onClick={() => {
                              stopSpeaking();
                              setCurrentSpeakingId(null);
                            }}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-50 text-rose-700 hover:bg-rose-100 text-xs font-bold transition-colors"
                            title="Stop speaking"
                          >
                            <VolumeX className="w-3.5 h-3.5" />
                            <span>रोकें (Stop)</span>
                          </button>
                        )}

                        {/* Repeat Button */}
                        <button
                          type="button"
                          onClick={() => {
                            setCurrentSpeakingId(msg.id);
                            speak(msg.text, () => setCurrentSpeakingId(null));
                          }}
                          className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 text-xs font-medium transition-colors"
                          title="Repeat response"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>दोबारा सुनें (Repeat)</span>
                        </button>
                      </div>

                      {/* Speaking Waveform Animation */}
                      {isThisSpeaking && (
                        <div className="flex items-center gap-1 h-4">
                          {[30, 80, 50, 100, 60].map((h, i) => (
                            <span
                              key={i}
                              className="w-1 bg-emerald-600 rounded-full animate-soundwave"
                              style={{ height: `${h * 0.16}px`, animationDelay: `${i * 0.1}s` }}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Follow-up Suggestion Chips */}
                {msg.sender === 'assistant' && msg.suggestions && (
                  <div className="mt-2 flex flex-wrap gap-1.5 max-w-[85%]">
                    {msg.suggestions.map((sug, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => handleSendConfirmedQuery(sug, false)}
                        disabled={isProcessing || isListening}
                        className="text-xs bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-medium px-3 py-1 rounded-full border border-emerald-200 transition-colors"
                      >
                        🌱 {sug}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {/* Processing Skeleton State */}
          {isProcessing && (
            <div className="flex items-center gap-3 p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl max-w-sm shadow-xs animate-pulse">
              <LoadingSpinner size="sm" />
              <div className="space-y-0.5">
                <span className="text-xs font-bold text-emerald-950 block">
                  {language === 'hi' ? 'किसान एआई विचार कर रहा है...' : 'Kisan AI is analyzing your query...'}
                </span>
                <span className="text-[11px] text-emerald-700">
                  {language === 'hi' ? 'फास्टएपीआई /api/chat से संपर्क जारी' : 'Connecting to FastAPI /api/chat'}
                </span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick prompt suggestions when conversation is fresh */}
        {messages.length <= 2 && (
          <div className="mt-8 pt-4 border-t border-slate-100">
            <QuickPromptChips onSelectPrompt={(p) => handleSendConfirmedQuery(p, false)} />
          </div>
        )}
      </div>

      {/* 4. Large Voice Microphone & Real-time Waveform Controller */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-lg space-y-6">
        
        {/* Central Pulsing Microphone Button */}
        <div className="flex flex-col items-center justify-center">
          <div className="relative">
            {/* Pulsing soundwave rings while listening */}
            {isListening && (
              <>
                <span className="absolute -inset-4 sm:-inset-6 rounded-full bg-rose-500/25 animate-ping" />
                <span className="absolute -inset-8 sm:-inset-10 rounded-full bg-rose-500/15 animate-pulse duration-700" />
              </>
            )}

            <button
              type="button"
              onClick={handleToggleListening}
              disabled={isProcessing || !isSpeechSupported}
              aria-label={isListening ? 'Stop listening' : 'Start speaking'}
              className={`relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full flex items-center justify-center transition-all duration-300 shadow-2xl focus:outline-none focus:ring-4 ${
                isListening
                  ? 'bg-gradient-to-tr from-rose-600 to-red-500 text-white shadow-rose-600/50 scale-105 focus:ring-rose-300'
                  : 'bg-gradient-to-tr from-emerald-600 via-emerald-500 to-green-500 text-white hover:from-emerald-700 hover:to-green-600 shadow-emerald-600/35 hover:scale-105 active:scale-95 focus:ring-emerald-300'
              } ${isProcessing || !isSpeechSupported ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isListening ? (
                <MicOff className="w-12 h-12 stroke-[2.2] animate-pulse" />
              ) : (
                <Mic className="w-12 h-12 stroke-[2.2]" />
              )}
            </button>
          </div>

          {/* Status Label & Waveform Animation */}
          <div className="mt-4 flex flex-col items-center gap-1.5">
            <div className="flex items-center gap-2">
              {isListening ? (
                <>
                  <span className="w-3 h-3 rounded-full bg-rose-600 animate-ping" />
                  <span className="text-sm font-extrabold text-rose-600 uppercase tracking-wide">
                    {language === 'hi' ? 'सुन रहा हूं... अपनी भाषा में बोलें' : 'Listening... Please speak now'}
                  </span>
                </>
              ) : isProcessing ? (
                <span className="text-xs font-bold text-amber-700">
                  {language === 'hi' ? 'प्रश्न का विश्लेषण जारी है...' : 'Processing response...'}
                </span>
              ) : isSpeaking ? (
                <span className="text-xs font-bold text-sky-700 flex items-center gap-1">
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{language === 'hi' ? 'उत्तर आवाज में बोला जा रहा है' : 'Reading answer aloud'}</span>
                </span>
              ) : (
                <span className="text-xs font-bold text-slate-700">
                  {language === 'hi' ? 'माइक दबाकर बोलें' : 'Tap microphone to speak'} ({activeVoiceLocale})
                </span>
              )}
            </div>

            {/* Smooth Soundwave Waveform while recording */}
            {isListening && (
              <div className="flex items-center gap-1.5 h-8 pt-1">
                {[20, 60, 40, 90, 50, 80, 100, 70, 95, 45, 85, 30, 90, 60, 25].map((val, i) => (
                  <span
                    key={i}
                    className="w-1.5 bg-rose-500 rounded-full animate-soundwave"
                    style={{ height: `${val * 0.28}px`, animationDelay: `${i * 0.07}s` }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 5. Live Speech Transcript Display & Editable Text Fallback */}
        <div className="space-y-3 pt-2 border-t border-slate-100">
          
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-bold flex items-center gap-1 text-slate-700">
              <Edit3 className="w-3.5 h-3.5 text-emerald-600" />
              <span>
                {language === 'hi' ? 'पहचाना गया टेक्स्ट (आप इसे संपादित भी कर सकते हैं):' : 'Recognized speech (Review & edit before sending):'}
              </span>
            </span>

            {confirmedText && (
              <button
                type="button"
                onClick={() => {
                  setConfirmedText('');
                  resetTranscript();
                }}
                className="text-[11px] text-slate-400 hover:text-rose-600 flex items-center gap-1"
              >
                <XCircle className="w-3 h-3" />
                <span>हटाएं (Clear)</span>
              </button>
            )}
          </div>

          {/* Editable Text Area for Recognized Voice */}
          <div className="relative">
            <textarea
              ref={textEditorRef}
              rows={2}
              value={confirmedText}
              onChange={(e) => setConfirmedText(e.target.value)}
              placeholder={
                isListening
                  ? language === 'hi'
                    ? 'आवाज पहचानी जा रही है... ' + (interimTranscript ? `"${interimTranscript}"` : '')
                    : 'Listening for speech... ' + (interimTranscript ? `"${interimTranscript}"` : '')
                  : language === 'hi'
                  ? 'माइक दबाकर बोलें या यहां अपनी कृषि समस्या टाइप करें...'
                  : 'Tap the mic to speak, or type your farming inquiry here...'
              }
              disabled={isProcessing}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-slate-50 focus:bg-white text-sm sm:text-base focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all font-sans resize-none"
            />
          </div>

          {/* Action Row: Send Confirmed Text Button */}
          <div className="flex items-center justify-between gap-3">
            <div className="text-[11px] text-slate-400">
              <span>स्थानिक भाषा: {activeVoiceLocale === 'hi-IN' ? 'हिन्दी (hi-IN)' : 'English (en-IN)'}</span>
            </div>

            <button
              type="button"
              onClick={() => handleSendConfirmedQuery(confirmedText, false)}
              disabled={!confirmedText.trim() || isProcessing || isListening}
              className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-200 text-white disabled:text-slate-400 font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-md shadow-emerald-600/20 disabled:shadow-none transition-all active:scale-95"
            >
              {isProcessing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>भेज रहा है...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>{language === 'hi' ? 'उत्तर प्राप्त करें (Send)' : 'Send Query'}</span>
                </>
              )}
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};

export default VoiceAssistant;
