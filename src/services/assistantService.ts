import apiClient from './api';
import {
  QueryRequestPayload,
  QueryResponse,
  ConsultationHistoryItem,
  MandiPriceItem,
  MandiSummary,
  CropAdvisoryItem,
  PestDiagnosisRequest,
  PestDiagnosisResponse,
  AssistantHealth
} from '../types';

export const assistantService = {
  // Direct FastAPI /api/chat endpoint
  async sendChat(payload: { message: string; language: string; conversation_id?: string }): Promise<{
    response: string;
    detected_topic: string;
    conversation_id: string;
  }> {
    try {
      const response = await apiClient.post('/chat', payload);
      return response.data;
    } catch {
      // Fallback to /assistant/query if /chat has alternate route prefix
      const fallbackRes = await apiClient.post<QueryResponse>('/assistant/query', {
        query: payload.message,
        language: payload.language,
      });
      return {
        response: fallbackRes.data.response,
        detected_topic: fallbackRes.data.category,
        conversation_id: payload.conversation_id || `conv_${Date.now()}`
      };
    }
  },

  // Main voice & query endpoint
  async askQuery(payload: QueryRequestPayload): Promise<QueryResponse> {
    const response = await apiClient.post<QueryResponse>('/assistant/query', payload);
    return response.data;
  },

  // Health and model status
  async getHealth(): Promise<AssistantHealth> {
    const response = await apiClient.get<AssistantHealth>('/assistant/health');
    return response.data;
  },

  // Mandi prices with filters
  async getMandiPrices(params?: {
    state?: string;
    commodity?: string;
    district?: string;
    search?: string;
    limit?: number;
  }): Promise<{ count: number; data: MandiPriceItem[] }> {
    const response = await apiClient.get<{ count: number; data: MandiPriceItem[] }>('/mandi/prices', { params });
    return response.data;
  },

  // Mandi summary statistics
  async getMandiSummary(): Promise<MandiSummary> {
    const response = await apiClient.get<MandiSummary>('/mandi/summary');
    return response.data;
  },

  // Crop records list
  async getCrops(): Promise<CropAdvisoryItem[]> {
    const response = await apiClient.get<CropAdvisoryItem[]>('/crops');
    return response.data;
  },

  // Crop details
  async getCropDetail(id: number): Promise<CropAdvisoryItem> {
    const response = await apiClient.get<CropAdvisoryItem>(`/crops/${id}`);
    return response.data;
  },

  // Pest Diagnosis
  async diagnosePest(payload: PestDiagnosisRequest): Promise<PestDiagnosisResponse> {
    const response = await apiClient.post<PestDiagnosisResponse>('/crops/diagnose', payload);
    return response.data;
  },

  // Consultation History
  async getHistory(limit: number = 30): Promise<ConsultationHistoryItem[]> {
    const response = await apiClient.get<ConsultationHistoryItem[]>('/history', { params: { limit } });
    return response.data;
  },

  // Delete history item
  async deleteHistoryItem(id: number): Promise<{ message: string; id: number }> {
    const response = await apiClient.delete<{ message: string; id: number }>(`/history/${id}`);
    return response.data;
  },

  // Clear all history
  async clearAllHistory(): Promise<{ message: string; count: number }> {
    const response = await apiClient.delete<{ message: string; count: number }>('/history');
    return response.data;
  }
};
