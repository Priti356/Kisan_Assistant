from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session

from ....core.database import get_db
from ....models.consultation import Consultation
from ....schemas.consultation import ConsultationHistoryItem

router = APIRouter()

@router.get("/", response_model=list[ConsultationHistoryItem])
def get_history(
    limit: int = Query(30, ge=1, le=100),
    offset: int = Query(0, ge=0),
    db: Session = Depends(get_db)
):
    """Returns past consultations with farmer queries and AI responses."""
    records = (
        db.query(Consultation)
        .order_by(Consultation.created_at.desc())
        .offset(offset)
        .limit(limit)
        .all()
    )
    
    result = []
    for r in records:
        result.append(
            ConsultationHistoryItem(
                id=r.id,
                query_text=r.query_text,
                response_text=r.response_text,
                language=r.language,
                audio_input=bool(r.audio_input),
                category=r.category,
                state=r.state,
                crop_name=r.crop_name,
                created_at=r.created_at.strftime("%Y-%m-%d %H:%M:%S") if r.created_at else ""
            )
        )
    return result

@router.delete("/{item_id}")
def delete_history_item(item_id: int, db: Session = Depends(get_db)):
    """Deletes a specific consultation history item."""
    item = db.query(Consultation).filter(Consultation.id == item_id).first()
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="History record not found.")
    db.delete(item)
    db.commit()
    return {"message": "History item deleted successfully", "id": item_id}

@router.delete("/")
def clear_all_history(db: Session = Depends(get_db)):
    """Clears all consultation history."""
    count = db.query(Consultation).delete()
    db.commit()
    return {"message": "All history records cleared", "count": count}
