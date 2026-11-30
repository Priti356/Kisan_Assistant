import uuid
import logging
from datetime import datetime
from typing import Optional, List
from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File, Form, Query
from sqlalchemy.orm import Session

from ..core.database import get_db
from ..core.config import settings
from ..models.consultation import Consultation
from ..schemas.chat import (
    ChatRequest,
    ChatResponse,
    CropAnalyzeResponse,
    ConversationHistoryItem,
    HealthResponse
)
from ..services.gemini_service import (
    generate_chat_response,
    analyze_crop_image,
    detect_message_topic
)

logger = logging.getLogger("kisan.api")

router = APIRouter()

# Allowed image upload MIME types and maximum size (10 MB)
ALLOWED_IMAGE_MIMES = {"image/jpeg", "image/png", "image/webp", "image/jpg"}
MAX_IMAGE_SIZE_BYTES = 10 * 1024 * 1024  # 10 MB

# ---------------------------------------------------------------------------
# 1. POST /api/chat
# ---------------------------------------------------------------------------
@router.post("/chat", response_model=ChatResponse, status_code=status.HTTP_200_OK)
def chat_with_assistant(
    payload: ChatRequest,
    db: Session = Depends(get_db)
):
    """
    Multilingual farming assistant endpoint.
    Accepts farmer messages in Hindi, English, Hinglish, etc.
    Persists conversations in SQLite and returns AI guidance with detected topic.
    """
    message_clean = payload.message.strip()
    if not message_clean:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Message cannot be empty."
        )

    # Resolve or generate conversation session ID
    conv_id = payload.conversation_id.strip() if payload.conversation_id else f"conv_{uuid.uuid4().hex[:12]}"

    # Fetch recent messages in this conversation for context memory
    recent_records = (
        db.query(Consultation)
        .filter(Consultation.conversation_id == conv_id)
        .order_by(Consultation.created_at.desc())
        .limit(4)
        .all()
    )
    history_context = [
        {"query": r.query_text, "response": r.response_text}
        for r in reversed(recent_records)
    ]

    try:
        # Generate advisory via Gemini or safety-compliant agricultural engine
        ai_reply, topic, is_live = generate_chat_response(
            message=message_clean,
            language=payload.language,
            conversation_history=history_context,
            conversation_id=conv_id
        )

        # Persist conversation record
        now = datetime.utcnow()
        record = Consultation(
            conversation_id=conv_id,
            query_text=message_clean,
            response_text=ai_reply,
            language=payload.language,
            audio_input=False,
            category=topic,
            created_at=now
        )
        db.add(record)
        db.commit()
        db.refresh(record)

        logger.info("Processed chat query for session %s (Topic: %s)", conv_id, topic)

        return ChatResponse(
            response=ai_reply,
            detected_topic=topic,
            conversation_id=conv_id,
            created_at=record.created_at.strftime("%Y-%m-%d %H:%M:%S")
        )

    except Exception as e:
        logger.error("Chat generation error: %s", type(e).__name__)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An error occurred while generating agricultural advisory. Please retry."
        )


# ---------------------------------------------------------------------------
# 2. POST /api/crop/analyze
# ---------------------------------------------------------------------------
@router.post("/crop/analyze", response_model=CropAnalyzeResponse, status_code=status.HTTP_200_OK)
async def analyze_crop(
    crop_image: UploadFile = File(..., description="Uploaded crop leaf or plant image"),
    crop_name: Optional[str] = Form(None, description="Optional name of the crop (e.g. Wheat, Mustard, Cotton)"),
    language: str = Form("hi", description="Response language: hi, en, etc.")
):
    """
    Crop Doctor image analysis endpoint.
    Validates uploaded plant image and returns possible diseases, uncertainty statement,
    possible causes, safe next steps, and expert consultation recommendation.
    """
    # 1. Validate file MIME type
    content_type = (crop_image.content_type or "").lower()
    if content_type not in ALLOWED_IMAGE_MIMES:
        raise HTTPException(
            status_code=status.HTTP_415_UNSUPPORTED_MEDIA_TYPE,
            detail=f"Unsupported file format '{content_type}'. Please upload a JPG, PNG, or WebP image."
        )

    # 2. Read and validate file size
    image_bytes = await crop_image.read()
    if len(image_bytes) == 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Uploaded image file is empty."
        )
    if len(image_bytes) > MAX_IMAGE_SIZE_BYTES:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail="Image size exceeds the 10 MB limit. Please upload a smaller photo."
        )

    try:
        # Perform visual diagnosis
        result = analyze_crop_image(
            image_bytes=image_bytes,
            mime_type=content_type,
            crop_name=crop_name.strip() if crop_name else None,
            language=language
        )
        logger.info("Analyzed crop image for crop '%s' (Size: %d bytes)", crop_name or "Unknown", len(image_bytes))
        return result

    except Exception as e:
        logger.error("Crop analysis error: %s", type(e).__name__)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Crop image diagnostic analysis failed. Please verify the image and retry."
        )


# ---------------------------------------------------------------------------
# 3. GET /api/history
# ---------------------------------------------------------------------------
@router.get("/history", response_model=List[ConversationHistoryItem], status_code=status.HTTP_200_OK)
def get_conversations_history(
    limit: int = Query(50, ge=1, le=100),
    offset: int = Query(0, ge=0),
    db: Session = Depends(get_db)
):
    """
    Retrieves previous conversations and consultation records.
    """
    records = (
        db.query(Consultation)
        .order_by(Consultation.created_at.desc())
        .offset(offset)
        .limit(limit)
        .all()
    )

    items = []
    for r in records:
        items.append(
            ConversationHistoryItem(
                conversation_id=r.conversation_id or str(r.id),
                id=r.id,
                message=r.query_text,
                response=r.response_text,
                language=r.language,
                detected_topic=r.category,
                created_at=r.created_at.strftime("%Y-%m-%d %H:%M:%S") if r.created_at else ""
            )
        )
    return items


# ---------------------------------------------------------------------------
# 4. DELETE /api/history/{conversation_id}
# ---------------------------------------------------------------------------
@router.delete("/history/{conversation_id}", status_code=status.HTTP_200_OK)
def delete_conversation(
    conversation_id: str,
    db: Session = Depends(get_db)
):
    """
    Deletes conversation history matching the given conversation_id or integer ID.
    """
    conv_id = conversation_id.strip()

    # Query matching records by conversation_id or id
    query = db.query(Consultation).filter(
        (Consultation.conversation_id == conv_id) | (Consultation.id == int(conv_id) if conv_id.isdigit() else False)
    )

    matched_records = query.all()
    if not matched_records:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Conversation '{conversation_id}' not found."
        )

    deleted_count = query.delete(synchronize_session=False)
    db.commit()

    logger.info("Deleted %d records for conversation_id '%s'", deleted_count, conv_id)
    return {
        "status": "success",
        "message": f"Conversation '{conversation_id}' deleted successfully.",
        "deleted_count": deleted_count
    }


# ---------------------------------------------------------------------------
# 5. GET /api/health
# ---------------------------------------------------------------------------
@router.get("/health", response_model=HealthResponse, status_code=status.HTTP_200_OK)
def health_check():
    """
    Returns backend health status, Gemini configuration state, active model, and database.
    """
    has_gemini = bool(settings.GEMINI_API_KEY and settings.GEMINI_API_KEY != "your_gemini_api_key_here")
    return HealthResponse(
        status="healthy",
        service="Kisan Voice AI Backend",
        gemini_configured=has_gemini,
        active_model=settings.GEMINI_MODEL,
        database="SQLite (SQLAlchemy 2.0)",
        version=settings.VERSION
    )
