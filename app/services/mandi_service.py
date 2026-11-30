from sqlalchemy.orm import Session
from typing import Optional
from app.models.mandi_price import MandiPrice

def get_mandi_prices(
    db: Session,
    state: Optional[str] = None,
    commodity: Optional[str] = None,
    district: Optional[str] = None,
    search: Optional[str] = None,
    limit: int = 50
) -> list[MandiPrice]:
    """Retrieve and filter mandi prices with search."""
    query = db.query(MandiPrice)
    
    if state and state.lower() != "all":
        query = query.filter(MandiPrice.state.ilike(f"%{state}%"))
    if commodity and commodity.lower() != "all":
        query = query.filter(MandiPrice.commodity.ilike(f"%{commodity}%"))
    if district:
        query = query.filter(MandiPrice.district.ilike(f"%{district}%"))
    if search:
        search_filter = (
            MandiPrice.commodity.ilike(f"%{search}%") |
            MandiPrice.market.ilike(f"%{search}%") |
            MandiPrice.district.ilike(f"%{search}%") |
            MandiPrice.state.ilike(f"%{search}%")
        )
        query = query.filter(search_filter)
        
    return query.order_by(MandiPrice.commodity.asc(), MandiPrice.modal_price.desc()).limit(limit).all()

def get_mandi_summary_stats(db: Session):
    """Returns top commodities, total markets tracked, and price highlight stats."""
    total_records = db.query(MandiPrice).count()
    states = [r[0] for r in db.query(MandiPrice.state).distinct().all()]
    commodities = [r[0] for r in db.query(MandiPrice.commodity).distinct().all()]
    top_gainers = db.query(MandiPrice).filter(MandiPrice.price_trend == "up").limit(5).all()
    
    return {
        "total_records": total_records,
        "states_count": len(states),
        "commodities_count": len(commodities),
        "states": sorted(states),
        "commodities": sorted(commodities),
        "top_gainers": [item.to_dict() for item in top_gainers]
    }
