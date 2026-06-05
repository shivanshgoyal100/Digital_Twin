**Donald Knuth Digital Twin**

A conversational AI-powered digital twin of Donald E. Knuth that combines Retrieval-Augmented Generation (RAG), speech technologies, and a modern React interface to simulate text and voice-based interactions inspired by Knuth's writings, research, and contributions to computer science.

**Overview**

The Donald Knuth Digital Twin enables users to:

1. Chat with a knowledge-grounded AI persona of Donald Knuth.
2. Ask questions about algorithms, mathematics, computer science, TeX, and The Art of Computer Programming.
3. Interact through both text and voice.
4. Receive responses generated using a Retrieval-Augmented Generation (RAG) pipeline.
5. Experience natural speech synthesis through Text-to-Speech (TTS).
6. Use Speech-to-Text (STT) for hands-free conversations.
**Features**
**1. Text-Based Conversation**
1. Interactive chat interface
2. Real-time AI responses
3. Context-aware retrieval from Knuth's knowledge base
4. Persistent conversational experience
**2. Voice-Based Conversation**
1. Speech-to-Text using Whisper
2. Text-to-Speech using gTTS or XTTS
3. Voice interaction mode
4. Hands-free communication
**3. Retrieval-Augmented Generation (RAG)**
1. Document chunking and embedding generation
2. Semantic search using ChromaDB
3. Context retrieval from Knuth-related documents
4. Enhanced factual grounding
**5. Modern User Interface**
1. React frontend
2. TailwindCSS styling
3. Multi-page application structure
4. Responsive design
5. Book-inspired aesthetic

**Technology Stack**
1. **Frontend**
React
React Router
Tailwind CSS
Axios
Web Speech API
2. **Backend**
FastAPI
Python
Uvicorn
Pydantic
3. **AI Components**
Google Gemini API
LangChain
ChromaDB
Sentence Transformers
Speech Technologies
Speech-to-Text
OpenAI Whisper
Whisper Local Models
Text-to-Speech
gTTS
XTTS-v2 (optional voice cloning)
