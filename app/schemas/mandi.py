from pydantic import BaseModel
from typing import Optional

class MandiPriceItem(BaseModel):
    id: int
    commodity: str
    state: str
    district: str
    market: str
    min_price: float
    max_price: float
    modal_price: float
    price_trend: str
    arrival_date: str
    grade: str

    class Config:
        from_attributes = True

class MandiFilterParams(BaseModel):
    state: Optional[str] = None
    commodity: Optional[str] = None
    district: Optional[str] = None
    search: Optional[str] = None
