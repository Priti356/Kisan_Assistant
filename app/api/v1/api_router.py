from fastapi import APIRouter
from .endpoints import voice_assistant, mandi, crops, history

api_router = APIRouter()

api_router.include_router(voice_assistant.router, prefix="/assistant", tags=["Voice Assistant"])
api_router.include_router(mandi.router, prefix="/mandi", tags=["Mandi Prices"])
api_router.include_router(crops.router, prefix="/crops", tags=["Crop Advisory"])
api_router.include_router(history.router, prefix="/history", tags=["Consultation History"])
