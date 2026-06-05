from fastapi import APIRouter
from app.services.vector_service import search_documents

router = APIRouter()


@router.get("/")
def get_quotes():

    docs = search_documents(
        "Donald Knuth famous quotes",
        10
    )

    return {
        "quotes": docs
    }