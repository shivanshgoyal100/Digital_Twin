from pydantic import BaseModel


class ChatRequest(BaseModel):
    query: str


class VoiceRequest(BaseModel):
    text: str