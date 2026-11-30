import React, { useState, useEffect } from 'react';
import { 
  Settings as SettingsIcon, 
  Languages, 
  Volume2, 
  User, 
  Save, 
  CheckCircle2, 
  Play, 
  RotateCcw,
  Sparkles,
  Sliders,
  ShieldCheck
} from 'lucide-react';
import { useLanguage, SUPPORTED_LANGUAGES } from '../context/LanguageContext';
import { LanguageCode, UserSettings } from '../types';
import AlertBanner from '../components/common/AlertBanner';

const DEFAULT_SETTINGS: UserSettings = {
  language: 'hi',
  speechLocale: 'hi-IN',
  voiceRate: 0.95,
  voicePitch: 1.0,
  autoSpeak: true,
  selectedVoiceName: '',
  farmerName: 'राम सिंह (Ram Singh)',
  farmerState: 'Punjab',
  primaryCrop: 'Wheat (गेहूं)',
  farmSizeAcres: '5'
};

const Settings: React.FC = () => {
  const { language, setLanguage, currentLanguage } = useLanguage();

  const [settings, setSettings] = useState<UserSettings>(() => {
    try {
      const saved = localStorage.getItem('kisan_settings');
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return DEFAULT_SETTINGS;
  });

  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);
  const [isTestingVoice, setIsTestingVoice] = useState<boolean>(false);

  // Load browser voices
  useEffect(() => {
    const updateVoices = () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        const voices = window.speechSynthesis.getVoices();
        setAvailableVoices(voices);
      }
    };

    updateVoices();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('kisan_settings', JSON.stringify(settings));
    setLanguage(settings.language);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleTestVoice = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    
    window.speechSynthesis.cancel();
    const testPhrase =
      settings.language === 'hi'
        ? 'नमस्ते किसान भाई, किसान वॉयस एआई में आपका स्वागत है। आपकी फसल अच्छी रहे।'
        : 'Namaste Farmer! Welcome to Kisan Voice AI. May your harvest be bountiful.';

    const utterance = new SpeechSynthesisUtterance(testPhrase);
    utterance.rate = settings.voiceRate;
    utterance.pitch = settings.voicePitch;
    utterance.lang = settings.speechLocale;

    if (settings.selectedVoiceName) {
      const match = availableVoices.find(v => v.name === settings.selectedVoiceName);
      if (match) utterance.voice = match;
    }

    utterance.onstart = () => setIsTestingVoice(true);
    utterance.onend = () => setIsTestingVoice(false);
    utterance.onerror = () => setIsTestingVoice(false);

    window.speechSynthesis.speak(utterance);
  };

  const handleResetDefaults = () => {
    setSettings(DEFAULT_SETTINGS);
    setLanguage(DEFAULT_SETTINGS.language);
    localStorage.setItem('kisan_settings', JSON.stringify(DEFAULT_SETTINGS));
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      {/* 1. Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 to-emerald-950 text-white rounded-3xl p-6 sm:p-8 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-emerald-900/60 rounded-xl">
              <SettingsIcon className="w-6 h-6 text-emerald-400" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold">{language === 'hi' ? 'सेटिंग्स एवं प्राथमिकताएं' : 'Settings & Preferences'}</h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            {language === 'hi'
              ? 'भाषा, आवाज की गति एवं प्रोफाइल को अपनी सुविधा अनुसार अनुकूलित करें।'
              : 'Customize language, voice narration speed, and farmer profile.'}
          </p>
        </div>

        <button
          type="button"
          onClick={handleResetDefaults}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition-colors w-fit"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>डिफ़ॉल्ट सेटिंग्स (Reset)</span>
        </button>
      </div>

      {saveSuccess && (
        <AlertBanner
          type="success"
          message={language === 'hi' ? 'सेटिंग्स सफलतापूर्वक सहेजी गईं।' : 'Settings successfully saved.'}
          onClose={() => setSaveSuccess(false)}
        />
      )}

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* 2. Language Preferences Section */}
        <section className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <Languages className="w-5 h-5 text-emerald-600" />
            <h3 className="font-extrabold text-base text-slate-900">
              1. {language === 'hi' ? 'भाषा प्राथमिकता (Language Preferences)' : 'Language Preferences'}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                ऐप की मुख्य भाषा (App Language)
              </label>
              <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-2xl border border-slate-200">
                <button
                  type="button"
                  onClick={() => setSettings(s => ({ ...s, language: 'hi', speechLocale: 'hi-IN' }))}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    settings.language === 'hi'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  हिन्दी (Hindi)
                </button>
                <button
                  type="button"
                  onClick={() => setSettings(s => ({ ...s, language: 'en', speechLocale: 'en-IN' }))}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    settings.language === 'en'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  English
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                आवाज पहचान भाषा (Speech Recognition Locale)
              </label>
              <select
                value={settings.speechLocale}
                onChange={(e) => setSettings(s => ({ ...s, speechLocale: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 bg-slate-50 text-xs sm:text-sm focus:outline-none focus:border-emerald-500"
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option key={lang.speechLocale} value={lang.speechLocale}>
                    {lang.nativeName} ({lang.name}) - {lang.speechLocale}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* 3. Voice Preferences Section */}
        <section className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Volume2 className="w-5 h-5 text-emerald-600" />
              <h3 className="font-extrabold text-base text-slate-900">
                2. {language === 'hi' ? 'आवाज एवं वाचन प्राथमिकता (Voice Preferences)' : 'Voice Preferences'}
              </h3>
            </div>
            <button
              type="button"
              onClick={handleTestVoice}
              disabled={isTestingVoice}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 hover:bg-emerald-100 text-xs font-bold transition-colors border border-emerald-200"
            >
              <Play className="w-3.5 h-3.5 fill-emerald-800" />
              <span>{isTestingVoice ? 'बोल रहा है...' : 'आवाज टेस्ट करें (Test Voice)'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Speed Rate Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span>बोलने की गति (Speech Rate):</span>
                <span className="text-emerald-700">{settings.voiceRate}x</span>
              </div>
              <input
                type="range"
                min="0.7"
                max="1.3"
                step="0.05"
                value={settings.voiceRate}
                onChange={(e) => setSettings(s => ({ ...s, voiceRate: parseFloat(e.target.value) }))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>धीमी (0.7x)</span>
                <span>सामान्य (1.0x)</span>
                <span>तेज़ (1.3x)</span>
              </div>
            </div>

            {/* Pitch Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span>स्वर का तारत्व (Voice Pitch):</span>
                <span className="text-emerald-700">{settings.voicePitch}</span>
              </div>
              <input
                type="range"
                min="0.8"
                max="1.3"
                step="0.05"
                value={settings.voicePitch}
                onChange={(e) => setSettings(s => ({ ...s, voicePitch: parseFloat(e.target.value) }))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>गंभीर (0.8)</span>
                <span>सामान्य (1.0)</span>
                <span>तीखा (1.3)</span>
              </div>
            </div>

            {/* Auto-Speak Toggle */}
            <div className="sm:col-span-2 flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <div>
                <h4 className="text-sm font-bold text-slate-900">स्वतः बोलकर उत्तर दें (Auto-speak responses)</h4>
                <p className="text-xs text-slate-500">माइक से पूछने पर एआई उत्तर स्वतः आवाज में सुनाएगा।</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.autoSpeak}
                  onChange={(e) => setSettings(s => ({ ...s, autoSpeak: e.target.checked }))}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600" />
              </label>
            </div>

          </div>
        </section>

        {/* 4. Farmer Profile Section */}
        <section className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <User className="w-5 h-5 text-emerald-600" />
            <h3 className="font-extrabold text-base text-slate-900">
              3. {language === 'hi' ? 'किसान प्रोफाइल (Farmer Profile)' : 'Farmer Profile'}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                किसान का नाम (Farmer Name)
              </label>
              <input
                type="text"
                value={settings.farmerName}
                onChange={(e) => setSettings(s => ({ ...s, farmerName: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-500 bg-slate-50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                राज्य (State)
              </label>
              <input
                type="text"
                value={settings.farmerState}
                onChange={(e) => setSettings(s => ({ ...s, farmerState: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-500 bg-slate-50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                मुख्य फसल (Primary Crop)
              </label>
              <input
                type="text"
                value={settings.primaryCrop}
                onChange={(e) => setSettings(s => ({ ...s, primaryCrop: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-500 bg-slate-50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                खेत का क्षेत्रफल (Land Size in Acres)
              </label>
              <input
                type="text"
                value={settings.farmSizeAcres}
                onChange={(e) => setSettings(s => ({ ...s, farmSizeAcres: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-500 bg-slate-50"
              />
            </div>
          </div>
        </section>

        {/* Submit Save Button */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="submit"
            className="px-8 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm flex items-center gap-2 shadow-lg shadow-emerald-600/30 transition-all active:scale-95"
          >
            <Save className="w-4 h-4" />
            <span>{language === 'hi' ? 'सेटिंग्स सहेजें (Save Settings)' : 'Save Settings'}</span>
          </button>
        </div>

      </form>

    </div>
  );
};

export default Settings;
