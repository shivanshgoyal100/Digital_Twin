from app.services.vector_service import search
from app.services.gemini_service import generate_answer

def ask_question(question):
    # 1. Retrieve the relevant document chunks
    retrieved = search(question)

    docs = retrieved["documents"][0]
    metas = retrieved.get("metadatas", [[]])[0]

    # 2. Combine chunks into a single context string
    context = "\n\n".join(docs)

    # 3. Call generate_answer with the exact arguments it expects
    answer = generate_answer(context, question)

    # 4. Extract and deduplicate source titles for your frontend clean array
    sources = list(set([m.get("source", "Unknown Source") for m in metas]))

    return {
        "answer": answer,
        "sources": sources
    }