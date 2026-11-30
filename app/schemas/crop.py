from pydantic import BaseModel
from typing import Optional

class CropAdvisoryItem(BaseModel):
    id: int
    crop_name: str
    hindi_name: str
    season: str
    soil_type: str
    water_requirement: str
    duration_days: int
    common_pests: str
    prevention_advisory: str
    fertilizer_schedule: str

    class Config:
        from_attributes = True

class PestDiagnosisRequest(BaseModel):
    crop_name: str
    symptoms: str = ""
    language: str = "hi"
    state: Optional[str] = None
    image_data: Optional[str] = None # Base64 image payload for Crop Doctor

class PestDiagnosisResponse(BaseModel):
    diagnosis: str
    possible_pests_diseases: list[str]
    immediate_treatment: str
    organic_alternatives: str
    preventive_measures: str
    is_live_ai: bool
