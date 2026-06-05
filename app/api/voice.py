from fastapi import APIRouter
from app.services.tts_service import text_to_speech

router = APIRouter()


@router.post("/")
def voice(text: str):

    path = text_to_speech(text)

    return {
        "audio_file": path
    }