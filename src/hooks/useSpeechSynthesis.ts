import { useState, useEffect, useCallback, useRef } from 'react';

export type SpeechSynthesisState = 'idle' | 'speaking' | 'paused';

export function useSpeechSynthesis(locale: string = 'hi-IN') {
  const [speechState, setSpeechState] = useState<SpeechSynthesisState>('idle');
  const [isSupported, setIsSupported] = useState<boolean>(true);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  
  const lastSpokenTextRef = useRef<string>('');
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setIsSupported(false);
      return;
    }

    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      setAvailableVoices(voices);
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stop = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setSpeechState('idle');
    }
  }, []);

  const speak = useCallback(
    (text: string, onEndCallback?: () => void) => {
      if (!isSupported || !text) return;

      stop(); // Stop any existing audio first
      lastSpokenTextRef.current = text;

      // Clean markdown asterisks and bullets for smooth rural TTS reading
      const cleanText = text
        .replace(/[*#_`]/g, '')
        .replace(/\n\s*-\s*/g, '. ')
        .replace(/\n\d+\.\s*/g, '. ')
        .trim();

      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = locale;
      utterance.rate = 0.95; // Calm, measured pacing suitable for rural listeners
      utterance.pitch = 1.0;

      // Choose matching voice for language
      const voices = window.speechSynthesis.getVoices();
      const targetPrefix = locale.toLowerCase().slice(0, 2);
      const matchingVoice = voices.find((v) => {
        const voiceLang = v.lang.toLowerCase().replace('_', '-');
        return voiceLang.startsWith(locale.toLowerCase()) || voiceLang.startsWith(targetPrefix);
      });

      if (matchingVoice) {
        utterance.voice = matchingVoice;
      }

      utterance.onstart = () => {
        setSpeechState('speaking');
      };

      utterance.onend = () => {
        setSpeechState('idle');
        if (onEndCallback) onEndCallback();
      };

      utterance.onerror = (e) => {
        console.warn('Speech synthesis error:', e);
        setSpeechState('idle');
      };

      utteranceRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    },
    [isSupported, locale, stop]
  );

  const pause = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window && speechState === 'speaking') {
      window.speechSynthesis.pause();
      setSpeechState('paused');
    }
  }, [speechState]);

  const resume = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window && speechState === 'paused') {
      window.speechSynthesis.resume();
      setSpeechState('speaking');
    }
  }, [speechState]);

  // Replay last spoken response
  const replay = useCallback(
    (onEndCallback?: () => void) => {
      if (lastSpokenTextRef.current) {
        speak(lastSpokenTextRef.current, onEndCallback);
      }
    },
    [speak]
  );

  return {
    speak,
    stop,
    pause,
    resume,
    replay,
    speechState,
    isSpeaking: speechState === 'speaking',
    isPaused: speechState === 'paused',
    isSupported,
    availableVoices,
    lastSpokenText: lastSpokenTextRef.current,
  };
}
