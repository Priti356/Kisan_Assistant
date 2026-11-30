from pydantic import BaseModel, Field
from typing import Optional, List

class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=2000, description="Farmer message in Hindi, English, Hinglish, etc.")
    language: str = Field(default="hi", description="Target response language: hi, en, Hinglish, etc.")
    conversation_id: Optional[str] = Field(default=None, description="Optional conversation session ID")

class ChatResponse(BaseModel):
    response: str
    detected_topic: str
    conversation_id: str
    created_at: Optional[str] = None

class CropAnalyzeResponse(BaseModel):
    possible_disease_or_symptoms: str
    confidence_or_uncertainty_explanation: str
    possible_causes: List[str]
    safe_next_steps: List[str]
    recommendation_to_consult_expert: str
    is_live_ai: bool = False

class ConversationHistoryItem(BaseModel):
    conversation_id: str
    id: int
    message: str
    response: str
    language: str
    detected_topic: str
    created_at: str

    class Config:
        from_attributes = True

class HealthResponse(BaseModel):
    status: str
    service: str
    gemini_configured: bool
    active_model: str
    database: str
    version: str
