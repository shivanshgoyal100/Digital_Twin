from fastapi import APIRouter
from app.services.vector_service import search_documents

router = APIRouter()


@router.get("/")
def biography():

    docs = search_documents(
        "Donald Knuth biography",
        20
    )

    return {
        "biography": docs
    }