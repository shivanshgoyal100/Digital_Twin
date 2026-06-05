from fastapi import APIRouter
from app.services.vector_service import search_documents

router = APIRouter()


@router.get("/")
def lectures():

    docs = search_documents(
        "lecture transcript",
        50
    )

    return {
        "lectures": docs
    }