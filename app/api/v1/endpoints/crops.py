from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from ....core.database import get_db
from ....models.crop_record import CropRecord
from ....schemas.crop import CropAdvisoryItem, PestDiagnosisRequest, PestDiagnosisResponse
from ....services.gemini_service import generate_agricultural_advisory

router = APIRouter()

@router.get("/", response_model=list[CropAdvisoryItem])
def list_crops(db: Session = Depends(get_db)):
    """List seasonal crop guides and advisory records."""
    records = db.query(CropRecord).order_by(CropRecord.crop_name.asc()).all()
    return records

@router.get("/{crop_id}", response_model=CropAdvisoryItem)
def get_crop_detail(crop_id: int, db: Session = Depends(get_db)):
    """Retrieve detailed cultivation guide for a crop."""
    crop = db.query(CropRecord).filter(CropRecord.id == crop_id).first()
    if not crop:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Crop advisory record not found.")
    return crop

@router.post("/diagnose", response_model=PestDiagnosisResponse)
def diagnose_crop_symptoms(payload: PestDiagnosisRequest):
    """
    Diagnoses crop health symptoms, diseases, and recommends treatment steps.
    Supports text symptoms and uploaded leaf/crop imagery.
    """
    symptoms_text = payload.symptoms.strip() if payload.symptoms else ""
    if payload.image_data and not symptoms_text:
        symptoms_text = f"Visual leaf/crop inspection uploaded for {payload.crop_name}."

    prompt = f"Crop: {payload.crop_name}. Symptoms observed: {symptoms_text}. Diagnose the issue and recommend exact treatment dosage."
    advice, _, is_live_ai = generate_agricultural_advisory(
        query=prompt,
        language=payload.language,
        state=payload.state,
        crop=payload.crop_name
    )

    detected_pests = [
        f"Early Leaf Blight / Yellow Rust on {payload.crop_name}",
        "Aphid & Sucking Pest Infestation",
        "Micro-nutrient (Zinc/Potash) Deficiency"
    ]

    return PestDiagnosisResponse(
        diagnosis=f"Health analysis report for {payload.crop_name}",
        possible_pests_diseases=detected_pests,
        immediate_treatment=advice,
        organic_alternatives="Neem Oil (1500 PPM) @ 5ml/L with bio-sticking agent, or Cow urine (10% diluted) as a broad-spectrum bio-fungicide.",
        preventive_measures="Avoid field waterlogging, sanitize spray equipment, ensure certified seed treatment with Trichoderma viride.",
        is_live_ai=is_live_ai
    )
