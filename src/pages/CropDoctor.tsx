import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Stethoscope, 
  Upload, 
  Image as ImageIcon, 
  Trash2, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldAlert, 
  Bug, 
  ArrowRight, 
  RefreshCw,
  FileCheck,
  HelpCircle,
  Camera
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { assistantService } from '../services/assistantService';
import { PestDiagnosisResponse } from '../types';
import LoadingSpinner from '../components/common/LoadingSpinner';
import AlertBanner from '../components/common/AlertBanner';

const CROPS_LIST = [
  { id: 'Wheat', name: 'गेहूं (Wheat)' },
  { id: 'Mustard', name: 'सरसों (Mustard)' },
  { id: 'Cotton', name: 'कपास (Cotton)' },
  { id: 'Paddy', name: 'धान (Paddy/Rice)' },
  { id: 'Soybean', name: 'सोयाबीन (Soybean)' },
  { id: 'Tomato', name: 'टमाटर (Tomato)' },
  { id: 'Potato', name: 'आलू (Potato)' },
  { id: 'Onion', name: 'प्याज (Onion)' },
  { id: 'Gram', name: 'चना (Gram/Chana)' }
];

const SAMPLE_DIAGNOSES = [
  {
    crop: 'Wheat (गेहूं)',
    title: 'पीला रतुआ (Yellow Rust)',
    symptom: 'पत्तियों पर हल्दी जैसा पीला पाउडर और धारियां',
  },
  {
    crop: 'Mustard (सरसों)',
    title: 'माहू/चेपा कीट (Mustard Aphids)',
    symptom: 'फूलों और फलियों पर छोटे हरे-काले कीड़े चिपके हैं',
  },
  {
    crop: 'Cotton (कपास)',
    title: 'गुलाबी सुंडी (Pink Bollworm)',
    symptom: 'फूलों में रोसेट जैसी आकृति और डोडे में छेद',
  }
];

const CropDoctor: React.FC = () => {
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  const [selectedCrop, setSelectedCrop] = useState<string>('Wheat');
  const [symptoms, setSymptoms] = useState<string>('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFileName, setImageFileName] = useState<string>('');
  
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [diagnosisResult, setDiagnosisResult] = useState<PestDiagnosisResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image file (JPG, PNG, WebP).');
      return;
    }

    if (file.size > 8 * 1024 * 1024) {
      setError('Image size should be less than 8MB.');
      return;
    }

    setError(null);
    setImageFileName(file.name);

    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
    setImageFileName('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!symptoms.trim() && !imagePreview) {
      setError('Please upload a crop leaf image or describe observed symptoms.');
      return;
    }

    try {
      setIsAnalyzing(true);
      setError(null);

      const response = await assistantService.diagnosePest({
        crop_name: selectedCrop,
        symptoms: symptoms.trim() || `Visual leaf inspection of ${selectedCrop} submitted.`,
        language,
        image_data: imagePreview || undefined,
      });

      setDiagnosisResult(response);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Diagnosis analysis failed.';
      setError(msg);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSelectSample = (sample: typeof SAMPLE_DIAGNOSES[0]) => {
    setSelectedCrop(sample.crop.split(' ')[0]);
    setSymptoms(sample.symptom);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      
      {/* 1. Header Banner */}
      <div className="bg-gradient-to-r from-teal-900 via-emerald-800 to-green-900 text-white rounded-3xl p-6 sm:p-8 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-teal-800/80 rounded-xl">
                <Stethoscope className="w-6 h-6 text-teal-300" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold">{t.navCropDoctor}</h1>
            </div>
            <p className="text-xs sm:text-sm text-teal-100 max-w-xl">
              फसल के पत्तों, तने या फल की फोटो अपलोड करें अथवा लक्षण बताएं। एआई तुरंत रोग की पहचान कर ICAR प्रमाणित दवा व जैविक विकल्प सुझाएगा।
            </p>
          </div>

          <div className="bg-teal-950/40 p-3 rounded-2xl border border-teal-500/20 text-xs text-teal-200">
            <span className="font-bold block">✓ ICAR वैज्ञानिक डेटाबेस</span>
            <span>सटीक रासायनिक एवं जैविक खुराक</span>
          </div>
        </div>
      </div>

      {error && <AlertBanner type="error" message={error} onClose={() => setError(null)} />}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* 2. Left Column: Image Upload & Form (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          <form onSubmit={handleAnalyze} className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm space-y-6">
            
            {/* Step 1: Crop Selection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                1. फसल का चयन करें (Select Crop)
              </label>
              <div className="grid grid-cols-3 gap-2">
                {CROPS_LIST.map((crop) => (
                  <button
                    key={crop.id}
                    type="button"
                    onClick={() => setSelectedCrop(crop.name)}
                    className={`p-2.5 rounded-xl text-xs font-bold text-center transition-all border ${
                      selectedCrop === crop.name || selectedCrop === crop.id
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    {crop.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Image Upload Area */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                2. प्रभावित पौधे/पत्ती की फोटो अपलोड करें (Upload Crop Image)
              </label>
              
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
                id="crop-photo-upload"
              />

              {!imagePreview ? (
                <label
                  htmlFor="crop-photo-upload"
                  className="flex flex-col items-center justify-center p-8 rounded-2xl border-2 border-dashed border-slate-300 hover:border-emerald-500 bg-slate-50/70 hover:bg-emerald-50/30 cursor-pointer transition-all group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                    <Camera className="w-7 h-7" />
                  </div>
                  <span className="text-sm font-bold text-slate-800">
                    फोटो चुनें या कैमरे से खींचें
                  </span>
                  <span className="text-xs text-slate-400 mt-1">
                    JPG, PNG, WebP (अधिकतम 8MB)
                  </span>
                </label>
              ) : (
                <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 shadow-inner">
                  <img
                    src={imagePreview}
                    alt="Uploaded Crop preview"
                    className="w-full max-h-72 object-contain mx-auto"
                  />
                  <div className="absolute top-3 right-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      className="p-2 rounded-xl bg-slate-900/80 hover:bg-rose-600 text-white transition-colors"
                      title="Remove image"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="p-3 bg-slate-900/90 text-white text-xs flex items-center justify-between">
                    <span className="truncate max-w-[80%]">{imageFileName || 'crop_leaf.jpg'}</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      <FileCheck className="w-3.5 h-3.5" /> तैयार है
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Step 3: Observed Symptoms Input */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                3. देखे गए लक्षण लिखें या बताएं (Symptoms Description)
              </label>
              <textarea
                rows={3}
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                placeholder="उदा. पत्तियों पर हल्दी जैसे पीले धब्बे हैं, पत्तियां मुड़ रही हैं या किनारे सूख रहे हैं..."
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-slate-50 focus:bg-white text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
              />
            </div>

            {/* Sample Quick Fill chips */}
            <div>
              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold mb-2">
                <HelpCircle className="w-3.5 h-3.5 text-emerald-600" />
                <span>या सामान्य नमूना लक्षण चुनें:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {SAMPLE_DIAGNOSES.map((sample, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectSample(sample)}
                    className="text-xs bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 px-3 py-1.5 rounded-xl border border-slate-200 transition-colors text-left"
                  >
                    🔍 {sample.title} ({sample.crop})
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isAnalyzing}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 disabled:bg-slate-300 text-white font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/30 transition-all active:scale-98"
            >
              {isAnalyzing ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  <span>एआई फसल विश्लेषण जारी है...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>फसल जांचें (Analyze Crop Now)</span>
                </>
              )}
            </button>
          </form>

        </div>

        {/* 3. Right Column: AI Analysis Result Area (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm min-h-[460px] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-emerald-50 text-emerald-700 rounded-xl">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-base text-slate-900">
                      एआई विश्लेषण रिपोर्ट (Diagnosis Report)
                    </h3>
                    <p className="text-xs text-slate-400">वैज्ञानिक रोग पहचान व उपचार</p>
                  </div>
                </div>
                {diagnosisResult && (
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                    {diagnosisResult.is_live_ai ? 'Gemini Live' : 'Expert Agri'}
                  </span>
                )}
              </div>

              {isAnalyzing ? (
                <div className="py-16">
                  <LoadingSpinner message="पत्तियों के लक्षणों का विश्लेषण एवं ICAR दवा डेटाबेस से मिलान किया जा रहा है..." />
                </div>
              ) : diagnosisResult ? (
                <div className="space-y-4 animate-fadeIn">
                  
                  {/* Possible Disease Detected */}
                  <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-amber-900 flex items-center gap-1.5 uppercase">
                        <Bug className="w-4 h-4 text-amber-700" /> संभावित रोग / कीट:
                      </span>
                      <span className="text-[10px] bg-amber-200 text-amber-900 font-bold px-2 py-0.5 rounded-full">
                        सक्रिय खतरा
                      </span>
                    </div>
                    <ul className="space-y-1 text-xs sm:text-sm text-slate-800 font-bold">
                      {diagnosisResult.possible_pests_diseases.map((pest, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                          <span>{pest}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Immediate Recommended Treatment */}
                  <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 space-y-1.5">
                    <span className="text-xs font-extrabold text-emerald-950 flex items-center gap-1.5 uppercase">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" /> तत्काल प्रमाणित दवा (Recommended Treatment):
                    </span>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line font-medium">
                      {diagnosisResult.immediate_treatment}
                    </p>
                  </div>

                  {/* Organic Alternative */}
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                      🌿 जैविक देसी उपाय:
                    </span>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {diagnosisResult.organic_alternatives}
                    </p>
                  </div>

                  {/* Preventive Precautions */}
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                      🛡️ आगामी बचाव कदम:
                    </span>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {diagnosisResult.preventive_measures}
                    </p>
                  </div>

                </div>
              ) : (
                <div className="py-20 text-center text-slate-400 space-y-3">
                  <div className="w-16 h-16 rounded-3xl bg-slate-100 mx-auto flex items-center justify-center text-slate-400">
                    <Stethoscope className="w-8 h-8" />
                  </div>
                  <h4 className="font-bold text-slate-700 text-sm">अभी कोई रिपोर्ट नहीं है</h4>
                  <p className="text-xs text-slate-400 max-w-xs mx-auto">
                    बाईं ओर फसल का चयन करें, पत्ती की फोटो अपलोड करें या लक्षण लिखकर "फसल जांचें" बटन दबाएं।
                  </p>
                </div>
              )}
            </div>

            {diagnosisResult && (
              <div className="pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => navigate('/assistant', {
                    state: {
                      initialQuery: `${selectedCrop} में रोग नियंत्रण के लिए और क्या सावधानियां बरतें?`,
                      isVoice: false
                    }
                  })}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <span>वॉयस असिस्टेंट से इस बारे में और पूछें</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};

export default CropDoctor;
