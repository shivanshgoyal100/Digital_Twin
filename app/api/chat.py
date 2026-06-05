from fastapi import APIRouter
from pydantic import BaseModel

from app.services.rag_service import ask_question

router = APIRouter()

class Question(BaseModel):
    question:str

@router.post("/chat")
def chat(q:Question):

    answer = ask_question(
        q.question
    )

    return {
        "answer":answer
    }