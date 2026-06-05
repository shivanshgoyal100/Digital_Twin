from pydantic import BaseModel


class ChatResponse(BaseModel):
    answer: str


class QuoteResponse(BaseModel):
    quote: str


class BiographyResponse(BaseModel):
    biography: str