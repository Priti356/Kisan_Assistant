from datetime import datetime
from sqlalchemy import Column, Integer, String, Text, Boolean, DateTime
from ..core.database import Base

class Consultation(Base):
    __tablename__ = "consultations"

    id = Column(Integer, primary_key=True, index=True)
    conversation_id = Column(String(64), index=True, nullable=True)
    query_text = Column(Text, nullable=False)
    response_text = Column(Text, nullable=False)
    language = Column(String(10), default="hi")
    audio_input = Column(Boolean, default=False)
    category = Column(String(50), default="general")
    state = Column(String(100), nullable=True)
    crop_name = Column(String(100), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            "id": self.id,
            "conversation_id": self.conversation_id or str(self.id),
            "query_text": self.query_text,
            "response_text": self.response_text,
            "language": self.language,
            "audio_input": self.audio_input,
            "category": self.category,
            "state": self.state,
            "crop_name": self.crop_name,
            "created_at": self.created_at.isoformat() if self.created_at else None,
        }
