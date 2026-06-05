from fastapi import APIRouter
from app.services.vector_service import search_documents

router = APIRouter()


@router.get("/")
def research():

    docs = search_documents(
        "research papers",
        50
    )

    return {
        "papers": docs
    }