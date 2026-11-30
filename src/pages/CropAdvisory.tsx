import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  AlertCircle, 
  CheckCircle2, 
  Sprout, 
  Droplets, 
  Calendar, 
  Bug, 
  ShieldAlert, 
  Send,
  Sparkles,
  ChevronDown
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { assistantService } from '../services/assistantService';
import { CropAdvisoryItem, PestDiagnosisResponse } from '../types';
import LoadingSpinner from '../components/common/LoadingSpinner';
import AlertBanner from '../components/common/AlertBanner';

const CropAdvisory: React.FC = () => {
  const { t, language } = useLanguage();
  const [crops, setCrops] = useState<CropAdvisoryItem[]>([]);
  const [selectedCrop, setSelectedCrop] = useState<CropAdvisoryItem | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Diagnostic form state
  const [diagCropName, setDiagCropName] = useState<string>('Wheat (गेहूं)');
  const [symptoms, setSymptoms] = useState<string>('');
  const [diagLoading, setDiagLoading] = useState<boolean>(false);
  const [diagResult, setDiagResult] = useState<PestDiagnosisResponse | null>(null);
  const [diagError, setDiagError] = useState<string | null>(null);

  useEffect(() => {
    async function loadCrops() {
      try {
        setLoading(true);
        const data = await assistantService.getCrops();
        setCrops(data);
        if (data.length > 0) {
          setSelectedCrop(data[0]);
        }
      } catch (err) {
        console.warn('Error loading crops', err);
      } finally {
        setLoading(false);
      }
    }
    loadCrops();
  }, []);

  const handleDiagnosisSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!symptoms.trim() || diagLoading) return;

    try {
      setDiagLoading(true);
      setDiagError(null);
      const res = await assistantService.diagnosePest({
        crop_name: diagCropName,
        symptoms: symptoms.trim(),
        language
      });
      setDiagResult(res);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Diagnosis failed';
      setDiagError(msg);
    } finally {
      setDiagLoading(false);
    }
  };

  return (
    <div className="space-y-10">
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-green-800 to-emerald-800 rounded-3xl p-6 sm:p-8 text-white shadow-lg">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-emerald-800/80 rounded-2xl">
            <BookOpen className="w-7 h-7 text-emerald-300" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold">{t.navCrops}</h1>
            <p className="text-xs sm:text-sm text-emerald-100 mt-0.5">
              फसल उत्पादन गाइड, कीट-रोग पहचान व ICAR प्रमाणित रासायनिक एवं जैविक उपचार
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Symptom Diagnosis Tool */}
      <section className="bg-white rounded-3xl border border-emerald-100 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-rose-50 text-rose-600">
            <Bug className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              त्वरित फसल रोग एवं कीट डायग्नोसिस (AI Pest Diagnostic)
            </h2>
            <p className="text-xs text-slate-500">
              अपनी फसल के पत्ते का रंग, धब्बे या कीट के लक्षण बताएं और तुरंत वैज्ञानिक समाधान पाएं
            </p>
          </div>
        </div>

        <form onSubmit={handleDiagnosisSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-4">
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                फसल चुनें (Select Crop)
              </label>
              <select
                value={diagCropName}
                onChange={(e) => setDiagCropName(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-500 bg-slate-50"
              >
                <option value="Wheat (गेहूं)">गेहूं (Wheat)</option>
                <option value="Mustard (सरसों)">सरसों (Mustard)</option>
                <option value="Cotton (कपास)">कपास (Cotton)</option>
                <option value="Paddy (धान)">धान (Rice/Paddy)</option>
                <option value="Soybean (सोयाबीन)">सोयाबीन (Soybean)</option>
                <option value="Tomato (टमाटर)">टमाटर (Tomato)</option>
              </select>
            </div>

            <div className="sm:col-span-8">
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                फसल में क्या लक्षण दिख रहे हैं? (Observed Symptoms)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  placeholder="उदा. पत्तियों पर पीली धारियां और पाउडर दिख रहा है, पत्ते मुड़ रहे हैं..."
                  className="flex-1 px-4 py-3 rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-500 bg-slate-50"
                />
                <button
                  type="submit"
                  disabled={!symptoms.trim() || diagLoading}
                  className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-200 text-white font-bold text-sm flex items-center gap-2 shadow-md transition-all flex-shrink-0"
                >
                  {diagLoading ? (
                    <span>जांच जारी है...</span>
                  ) : (
                    <>
                      <span>जांचें</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </form>

        {diagError && <AlertBanner type="error" message={diagError} />}

        {/* Diagnosis Results Card */}
        {diagResult && (
          <div className="p-5 sm:p-6 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-emerald-200/60 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-600" />
                <h3 className="font-extrabold text-emerald-950 text-base">
                  डायग्नोसिस रिपोर्ट: {diagCropName}
                </h3>
              </div>
              <span className="bg-emerald-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
                {diagResult.is_live_ai ? 'Google Gemini AI' : 'Expert Knowledge Base'}
              </span>
            </div>

            <div className="space-y-3 text-sm text-slate-800">
              <div>
                <span className="font-bold text-emerald-900 block mb-1">
                  🩺 तत्काल रासायनिक/वैज्ञानिक उपचार (Immediate Remedy):
                </span>
                <p className="whitespace-pre-line leading-relaxed bg-white p-3.5 rounded-xl border border-emerald-100">
                  {diagResult.immediate_treatment}
                </p>
              </div>

              <div>
                <span className="font-bold text-green-900 block mb-1">
                  🌿 जैविक एवं देसी विकल्प (Organic Alternative):
                </span>
                <p className="bg-white p-3.5 rounded-xl border border-emerald-100 text-slate-700">
                  {diagResult.organic_alternatives}
                </p>
              </div>

              <div>
                <span className="font-bold text-slate-800 block mb-1">
                  🛡️ भविष्य में बचाव के उपाय (Preventive Steps):
                </span>
                <p className="text-slate-600">
                  {diagResult.preventive_measures}
                </p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Crop Encyclopedia Explorer */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sprout className="w-5 h-5 text-emerald-600" />
            <h2 className="text-xl font-bold text-slate-900">
              प्रमुख फसलों की संपूर्ण उत्पादन पुस्तिका (Crop Cultivation Guide)
            </h2>
          </div>
        </div>

        {loading ? (
          <LoadingSpinner message="फसल पुस्तिका लोड हो रही है..." />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Crop Selector List */}
            <div className="lg:col-span-4 space-y-2">
              {crops.map((crop) => (
                <button
                  key={crop.id}
                  onClick={() => setSelectedCrop(crop)}
                  className={`w-full p-4 rounded-2xl text-left transition-all border flex items-center justify-between ${
                    selectedCrop?.id === crop.id
                      ? 'bg-emerald-700 text-white border-emerald-700 shadow-md'
                      : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200'
                  }`}
                >
                  <div>
                    <h4 className="font-bold text-base">{crop.crop_name} ({crop.hindi_name})</h4>
                    <span className={`text-xs ${selectedCrop?.id === crop.id ? 'text-emerald-200' : 'text-slate-500'}`}>
                      सीजन: {crop.season} • अवधि: {crop.duration_days} दिन
                    </span>
                  </div>
                  <ChevronDown className={`w-4 h-4 transition-transform ${selectedCrop?.id === crop.id ? '-rotate-90' : ''}`} />
                </button>
              ))}
            </div>

            {/* Selected Crop Details */}
            {selectedCrop && (
              <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
                  <div>
                    <h3 className="text-2xl font-black text-slate-900">
                      {selectedCrop.crop_name} ({selectedCrop.hindi_name})
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      सीजन: <span className="font-semibold text-emerald-700">{selectedCrop.season}</span> • परिपक्वता अवधि: {selectedCrop.duration_days} दिन
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                    <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
                      <Sprout className="w-4 h-4 text-emerald-600" /> उपयुक्त मिट्टी (Soil Type)
                    </span>
                    <p className="text-xs sm:text-sm text-slate-800 font-medium">{selectedCrop.soil_type}</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                    <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
                      <Droplets className="w-4 h-4 text-sky-600" /> सिंचाई कार्यक्रम (Irrigation)
                    </span>
                    <p className="text-xs sm:text-sm text-slate-800 font-medium">{selectedCrop.water_requirement}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-1.5">
                    <h5 className="font-bold text-amber-950 text-sm flex items-center gap-1.5">
                      <Bug className="w-4 h-4 text-amber-700" /> मुख्य कीट व रोग (Pests & Diseases)
                    </h5>
                    <p className="text-xs sm:text-sm text-amber-900 leading-relaxed">
                      {selectedCrop.common_pests}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 space-y-1.5">
                    <h5 className="font-bold text-emerald-950 text-sm flex items-center gap-1.5">
                      <ShieldAlert className="w-4 h-4 text-emerald-700" /> निवारक सुरक्षा सलाह (Prevention Advisory)
                    </h5>
                    <p className="text-xs sm:text-sm text-emerald-900 leading-relaxed">
                      {selectedCrop.prevention_advisory}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                    <h5 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-emerald-600" /> खाद एवं पोषण प्रबंधन (Fertilizer Schedule)
                    </h5>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {selectedCrop.fertilizer_schedule}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
};

export default CropAdvisory;
