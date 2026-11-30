from sqlalchemy import Column, Integer, String, Text
from app.core.database import Base

class CropRecord(Base):
    __tablename__ = "crop_records"

    id = Column(Integer, primary_key=True, index=True)
    crop_name = Column(String(100), nullable=False, index=True)
    hindi_name = Column(String(100), nullable=False)
    season = Column(String(50), nullable=False) # Kharif, Rabi, Zaid
    soil_type = Column(String(100), nullable=False)
    water_requirement = Column(String(100), nullable=False)
    duration_days = Column(Integer, nullable=False)
    common_pests = Column(Text, nullable=False)
    prevention_advisory = Column(Text, nullable=False)
    fertilizer_schedule = Column(Text, nullable=False)

    def to_dict(self):
        return {
            "id": self.id,
            "crop_name": self.crop_name,
            "hindi_name": self.hindi_name,
            "season": self.season,
            "soil_type": self.soil_type,
            "water_requirement": self.water_requirement,
            "duration_days": self.duration_days,
            "common_pests": self.common_pests,
            "prevention_advisory": self.prevention_advisory,
            "fertilizer_schedule": self.fertilizer_schedule,
        }
