import chromadb

from sentence_transformers import SentenceTransformer

from app.config import CHROMA_PATH
from app.config import COLLECTION_NAME

client = chromadb.PersistentClient(
    path=CHROMA_PATH
)

collection = client.get_or_create_collection(
    name=COLLECTION_NAME
)

embedding_model = SentenceTransformer(
    "all-MiniLM-L6-v2"
)


def add_document(text, doc_id):

    embedding = embedding_model.encode(text).tolist()

    collection.add(
        ids=[doc_id],
        documents=[text],
        embeddings=[embedding],
        metadatas=[{"source": doc_id}]
    )


def search(query, k=5):

    query_embedding = embedding_model.encode(
        query
    ).tolist()

    results = collection.query(
        query_embeddings=[query_embedding],
        n_results=k,
        include=["documents", "metadatas", "distances"]
)

    return results