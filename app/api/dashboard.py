from fastapi import APIRouter
import chromadb

router = APIRouter()


@router.get("/")
def dashboard():

    client = chromadb.PersistentClient(
        path="chroma_db"
    )

    collection = client.get_collection(
        "knuth_collection"
    )

    count = collection.count()

    return {
        "documents": count
    }