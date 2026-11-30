from sqlalchemy import Column, Integer, String, Float
from app.core.database import Base

class MandiPrice(Base):
    __tablename__ = "mandi_prices"

    id = Column(Integer, primary_key=True, index=True)
    commodity = Column(String(100), nullable=False, index=True)
    state = Column(String(100), nullable=False, index=True)
    district = Column(String(100), nullable=False)
    market = Column(String(150), nullable=False)
    min_price = Column(Float, nullable=False)
    max_price = Column(Float, nullable=False)
    modal_price = Column(Float, nullable=False)
    price_trend = Column(String(20), default="stable") # up, down, stable
    arrival_date = Column(String(30), nullable=False)
    grade = Column(String(50), default="FAQ")

    def to_dict(self):
        return {
            "id": self.id,
            "commodity": self.commodity,
            "state": self.state,
            "district": self.district,
            "market": self.market,
            "min_price": self.min_price,
            "max_price": self.max_price,
            "modal_price": self.modal_price,
            "price_trend": self.price_trend,
            "arrival_date": self.arrival_date,
            "grade": self.grade,
        }
