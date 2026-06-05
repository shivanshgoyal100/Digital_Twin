from pathlib import Path

from app.services.vector_service import add_document


def read_text_file(file_path: Path):
    """Safely read any text file"""
    return file_path.read_text(encoding="utf-8", errors="ignore")


def ingest():

    BASE_DIR = Path(__file__).resolve().parents[2]
    DATA_DIR = BASE_DIR / "data"

    all_docs = []

    # ---------------------------
    # Ingest all text-based folders
    # ---------------------------
    FOLDERS = [
        "biography",
        "faq",
        "interviews",
        "lectures",
        "quotes",
        "research"
    ]

    for folder in FOLDERS:
        folder_path = DATA_DIR / folder

        if not folder_path.exists():
            continue

        for file in folder_path.rglob("*"):

            # skip non-text files for now
            if file.suffix.lower() not in [".txt", ".md", ".tex"]:
                continue

            try:
                text = read_text_file(file)

                if not text.strip():
                    continue

                all_docs.append({
                    "source": str(file),
                    "text": text
                })

            except Exception as e:
                print(f"Skipping {file}: {e}")

    # ---------------------------
    # Store in ChromaDB
    # ---------------------------
    for i, doc in enumerate(all_docs):

        add_document(
            text=doc["text"],
            doc_id=f"{Path(doc['source']).stem}_{i}"
        )

    print(f"✅ Ingestion complete. Total docs indexed: {len(all_docs)}")


if __name__ == "__main__":
    ingest()