from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import Optional

from ....core.database import get_db
from ....services.mandi_service import get_mandi_prices, get_mandi_summary_stats

router = APIRouter()

@router.get("/prices")
def fetch_mandi_prices(
    state: Optional[str] = Query(None, description="State filter"),
    commodity: Optional[str] = Query(None, description="Commodity filter"),
    district: Optional[str] = Query(None, description="District filter"),
    search: Optional[str] = Query(None, description="Search keyword in market, commodity or district"),
    limit: int = Query(50, ge=1, le=100),
    db: Session = Depends(get_db)
):
    """Returns filtered APMC Mandi commodity rates."""
    items = get_mandi_prices(
        db=db,
        state=state,
        commodity=commodity,
        district=district,
        search=search,
        limit=limit
    )
    return {
        "count": len(items),
        "data": [item.to_dict() for item in items]
    }

@router.get("/summary")
def fetch_mandi_summary(db: Session = Depends(get_db)):
    """Returns aggregate summary metrics across mandis and commodities."""
    return get_mandi_summary_stats(db)
