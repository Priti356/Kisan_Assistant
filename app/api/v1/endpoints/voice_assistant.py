from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from datetime import datetime

from ....core.database import get_db
from ....core.config import settings
from ....schemas.consultation import QueryRequest, QueryResponse
from ....models.consultation import Consultation
from ....services.gemini_service import generate_agricultural_advisory

router = APIRouter()

SUPPORTED_LANGUAGES = [
    {"code": "hi", "name": "हिन्दी (Hindi)"},
    {"code": "en", "name": "English"},
    {"code": "pa", "name": "ਪੰਜਾਬੀ (Punjabi)"},
    {"code": "mr", "name": "मराठी (Marathi)"},
    {"code": "te", "name": "తెలుగు (Telugu)"},
    {"code": "ta", "name": "தமிழ் (Tamil)"},
    {"code": "gu", "name": "ગુજરાતી (Gujarati)"},
    {"code": "bn", "name": "বাংলা (Bengali)"},
]

@router.get("/health")
def get_service_status():
    """Returns AI service status and configuration."""
    has_gemini_key = bool(settings.GEMINI_API_KEY and settings.GEMINI_API_KEY != "your_gemini_api_key_here")
    return {
        "status": "healthy",
        "service": "Kisan Voice AI Engine",
        "gemini_configured": has_gemini_key,
        "active_model": settings.GEMINI_MODEL,
        "supported_languages": SUPPORTED_LANGUAGES,
        "voice_api": "Browser Web Speech API (W3C standard)"
    }

@router.post("/query", response_model=QueryResponse)
def ask_voice_assistant(payload: QueryRequest, db: Session = Depends(get_db)):
    """
    Main endpoint for farmer queries (transcribed from voice or typed).
    Queries Google Gemini API or intelligent agricultural knowledge engine.
    Persists consultation history in SQLite.
    """
    if not payload.query or not payload.query.strip():
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Query text cannot be empty."
        )

    # Generate response
    response_text, category, is_live_ai = generate_agricultural_advisory(
        query=payload.query.strip(),
        language=payload.language,
        state=payload.state,
        crop=payload.crop
    )

    # Save to SQLite database
    record = Consultation(
        query_text=payload.query.strip(),
        response_text=response_text,
        language=payload.language,
        audio_input=payload.is_voice,
        category=category,
        state=payload.state,
        crop_name=payload.crop,
        created_at=datetime.utcnow()
    )
    db.add(record)
    db.commit()
    db.refresh(record)

    # Dynamic suggestions based on query category
    suggestions = get_contextual_suggestions(category, payload.language)

    return QueryResponse(
        id=record.id,
        query=record.query_text,
        response=record.response_text,
        language=record.language,
        category=record.category,
        state=record.state,
        crop=record.crop_name,
        created_at=record.created_at.strftime("%Y-%m-%d %H:%M:%S"),
        is_live_ai=is_live_ai,
        suggestions=suggestions
    )

def get_contextual_suggestions(category: str, language: str) -> list[str]:
    is_hindi = language.startswith("hi")
    if category == "crop_disease":
        return [
            "जैविक कीटनाशक कैसे बनाएं?" if is_hindi else "How to make organic neem spray?",
            "छिड़काव का सबसे सही समय क्या है?" if is_hindi else "Best time for spray application?",
            "क्या फफूंदनाशक खाद के साथ मिला सकते हैं?" if is_hindi else "Can fungicide be mixed with fertilizer?"
        ]
    elif category == "fertilizer":
        return [
            "NPK 19:19:19 का सही समय?" if is_hindi else "Right time for NPK 19:19:19?",
            "जिंक की कमी के क्या लक्षण हैं?" if is_hindi else "What are zinc deficiency signs?",
            "गोबर खाद का सही इस्तेमाल कैसे करें?" if is_hindi else "Best practice for FYM/compost?"
        ]
    elif category == "mandi_price":
        return [
            "गेहूं का न्यूनतम समर्थन मूल्य (MSP) क्या है?" if is_hindi else "What is the current MSP for Wheat?",
            "e-NAM पोर्टल पर रजिस्ट्रेशन कैसे करें?" if is_hindi else "How to register on e-NAM portal?",
            "फसल को स्टोर करने के लिए सरकारी वेयरहाउस?" if is_hindi else "Government warehouses for crop storage?"
        ]
    return [
        "गेहूं में पीलापन कैसे दूर करें?" if is_hindi else "How to treat yellow leaves in wheat?",
        "आज का मंडी भाव क्या है?" if is_hindi else "What are today's Mandi prices?",
        "पीएम किसान की अगली किस्त कब आएगी?" if is_hindi else "PM Kisan next installment status?"
    ]
