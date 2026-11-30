import { useState, useEffect, useRef, useCallback } from 'react';

interface SpeechRecognitionEventLike {
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string;
      };
      isFinal: boolean;
    };
    length: number;
  };
}

interface SpeechRecognitionErrorEventLike {
  error: string;
  message?: string;
}

export type VoiceInputState = 'idle' | 'listening' | 'processing' | 'error';

export function useSpeechRecognition(locale: string = 'hi-IN') {
  const [state, setState] = useState<VoiceInputState>('idle');
  const [transcript, setTranscript] = useState<string>('');
  const [interimTranscript, setInterimTranscript] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [isSupported, setIsSupported] = useState<boolean>(true);
  const [permissionDenied, setPermissionDenied] = useState<boolean>(false);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null);
  const isManuallyStoppedRef = useRef<boolean>(false);

  // Initialize SpeechRecognition on mount or locale change
  useEffect(() => {
    const windowObj = window as unknown as {
      SpeechRecognition?: new () => unknown;
      webkitSpeechRecognition?: new () => unknown;
    };

    const SpeechRecognitionClass = windowObj.SpeechRecognition || windowObj.webkitSpeechRecognition;

    if (!SpeechRecognitionClass) {
      setIsSupported(false);
      return;
    }

    try {
      const recognition = new SpeechRecognitionClass() as {
        continuous: boolean;
        interimResults: boolean;
        lang: string;
        maxAlternatives: number;
        start: () => void;
        stop: () => void;
        abort: () => void;
        onstart: () => void;
        onend: () => void;
        onerror: (event: SpeechRecognitionErrorEventLike) => void;
        onresult: (event: SpeechRecognitionEventLike) => void;
      };

      recognition.continuous = true; // allow continuous speaking without abrupt cutoffs
      recognition.interimResults = true;
      recognition.lang = locale;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setState('listening');
        setError(null);
        setPermissionDenied(false);
        isManuallyStoppedRef.current = false;
      };

      recognition.onresult = (event: SpeechRecognitionEventLike) => {
        let finalTrans = '';
        let interimTrans = '';

        for (let i = 0; i < event.results.length; ++i) {
          const item = event.results[i];
          if (item.isFinal) {
            finalTrans += item[0].transcript;
          } else {
            interimTrans += item[0].transcript;
          }
        }

        if (finalTrans) {
          setTranscript((prev) => (prev ? `${prev} ${finalTrans}` : finalTrans));
          setInterimTranscript('');
        } else {
          setInterimTranscript(interimTrans);
        }
      };

      recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
        setState('error');
        if (event.error === 'not-allowed') {
          setPermissionDenied(true);
          setError(
            locale.startsWith('hi')
              ? 'माइक्रोफोन की अनुमति अस्वीकृत है। कृपया ब्राउज़र सेटिंग्स में माइक्रोफोन की अनुमति दें।'
              : 'Microphone permission denied. Please allow microphone access in your browser address bar.'
          );
        } else if (event.error === 'no-speech') {
          setError(
            locale.startsWith('hi')
              ? 'आवाज स्पष्ट नहीं आई। कृपया थोड़ा जोर से या दोबारा बोलें।'
              : 'Speech unclear or not detected. Please speak closer to your microphone and try again.'
          );
        } else if (event.error === 'audio-capture') {
          setError(
            locale.startsWith('hi')
              ? 'माइक्रोफोन नहीं मिला। कृपया माइक कनेक्शन जांचें।'
              : 'No microphone was found. Please ensure a microphone is connected.'
          );
        } else if (event.error === 'network') {
          setError(
            locale.startsWith('hi')
              ? 'नेटवर्क समस्या के कारण आवाज पहचान में बाधा आई।'
              : 'Network error encountered during speech recognition.'
          );
        } else {
          setError(`Speech error: ${event.error}`);
        }
      };

      recognition.onend = () => {
        // If not stopped intentionally, reset to idle
        setState((prev) => (prev === 'listening' ? 'idle' : prev));
      };

      recognitionRef.current = recognition;
    } catch {
      setIsSupported(false);
      setError('Could not initialize browser Speech Recognition.');
    }

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // ignore cleanup abort
        }
      }
    };
  }, [locale]);

  // Request mic permission and start recording
  const startListening = useCallback(async () => {
    setError(null);
    setPermissionDenied(false);

    // Explicitly request media permission if supported for smooth user prompt
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        // Close tracks immediately after permission granted, recognition takes over
        stream.getTracks().forEach((track) => track.stop());
      } catch (err: unknown) {
        const errorObj = err as { name?: string };
        if (errorObj?.name === 'NotAllowedError' || errorObj?.name === 'PermissionDeniedError') {
          setPermissionDenied(true);
          setError(
            locale.startsWith('hi')
              ? 'माइक्रोफोन की अनुमति अस्वीकृत है। कृपया ब्राउज़र सेटिंग्स में जाकर माइक्रोफोन चालू करें।'
              : 'Microphone permission was denied. Please allow access in browser site settings.'
          );
          setState('error');
          return;
        }
      }
    }

    if (!recognitionRef.current) {
      setError('Speech recognition engine is not ready.');
      setState('error');
      return;
    }

    try {
      recognitionRef.current.lang = locale;
      recognitionRef.current.start();
      setState('listening');
    } catch {
      try {
        recognitionRef.current.stop();
        setTimeout(() => {
          try {
            recognitionRef.current.lang = locale;
            recognitionRef.current.start();
            setState('listening');
          } catch (e) {
            console.warn('Recognition start retry error:', e);
          }
        }, 150);
      } catch (e) {
        console.warn('Recognition start error:', e);
      }
    }
  }, [locale]);

  const stopListening = useCallback(() => {
    isManuallyStoppedRef.current = true;
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
    }
    setState('idle');
  }, []);

  const resetTranscript = useCallback(() => {
    setTranscript('');
    setInterimTranscript('');
    setError(null);
  }, []);

  return {
    state,
    isListening: state === 'listening',
    transcript,
    interimTranscript,
    error,
    isSupported,
    permissionDenied,
    startListening,
    stopListening,
    resetTranscript,
    setTranscript,
    setError,
  };
}
