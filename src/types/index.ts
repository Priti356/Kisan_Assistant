export type LanguageCode = 'hi' | 'en' | 'pa' | 'mr' | 'te' | 'ta' | 'gu' | 'bn';

export interface LanguageOption {
  code: LanguageCode;
  name: string;
  nativeName: string;
  speechLocale: string;
}

export interface QueryRequestPayload {
  query: string;
  language: string;
  is_voice?: boolean;
  state?: string;
  crop?: string;
}

export interface QueryResponse {
  id: number;
  query: string;
  response: string;
  language: string;
  category: string;
  state?: string;
  crop?: string;
  created_at: string;
  is_live_ai: boolean;
  suggestions: string[];
}

export interface ConsultationHistoryItem {
  id: number;
  query_text: string;
  response_text: string;
  language: string;
  audio_input: boolean;
  category: string;
  state?: string;
  crop_name?: string;
  created_at: string;
}

export interface MandiPriceItem {
  id: number;
  commodity: string;
  state: string;
  district: string;
  market: string;
  min_price: number;
  max_price: number;
  modal_price: number;
  price_trend: 'up' | 'down' | 'stable';
  arrival_date: string;
  grade: string;
}

export interface MandiSummary {
  total_records: number;
  states_count: number;
  commodities_count: number;
  states: string[];
  commodities: string[];
  top_gainers: MandiPriceItem[];
}

export interface CropAdvisoryItem {
  id: number;
  crop_name: string;
  hindi_name: string;
  season: string;
  soil_type: string;
  water_requirement: string;
  duration_days: number;
  common_pests: string;
  prevention_advisory: string;
  fertilizer_schedule: string;
}

export interface PestDiagnosisRequest {
  crop_name: string;
  symptoms: string;
  language?: string;
  state?: string;
  image_data?: string;
}

export interface UserSettings {
  language: LanguageCode;
  speechLocale: string;
  voiceRate: number;
  voicePitch: number;
  autoSpeak: boolean;
  selectedVoiceName: string;
  farmerName: string;
  farmerState: string;
  primaryCrop: string;
  farmSizeAcres: string;
}

export interface PestDiagnosisResponse {
  diagnosis: string;
  possible_pests_diseases: string[];
  immediate_treatment: string;
  organic_alternatives: string;
  preventive_measures: string;
  is_live_ai: boolean;
}

export interface AssistantHealth {
  status: string;
  service: string;
  gemini_configured: boolean;
  active_model: string;
  voice_api: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  isVoice?: boolean;
  category?: string;
  isLiveAi?: boolean;
  suggestions?: string[];
}
