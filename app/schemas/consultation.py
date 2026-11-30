from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime

class QueryRequest(BaseModel):
    query: str = Field(..., min_length=2, max_length=1000, description="Farmer's query in native language or English")
    language: str = Field(default="hi", description="Language code: hi, en, mr, pa, te, ta, gu, etc.")
    is_voice: bool = Field(default=False, description="Whether query was transcribed from voice input")
    state: Optional[str] = Field(default=None, description="Farmer's state in India")
    crop: Optional[str] = Field(default=None, description="Specific crop mentioned")

class QueryResponse(BaseModel):
    id: int
    query: str
    response: str
    language: str
    category: str
    state: Optional[str] = None
    crop: Optional[str] = None
    created_at: str
    is_live_ai: bool
    suggestions: list[str] = []

class ConsultationHistoryItem(BaseModel):
    id: int
    query_text: str
    response_text: str
    language: str
    audio_input: bool
    category: str
    state: Optional[str] = None
    crop_name: Optional[str] = None
    created_at: str

    class Config:
        from_attributes = True
