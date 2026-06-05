#  Donald Knuth Digital Twin 

An advanced conversational AI agent that emulates the legendary computer scientist **Donald E. Knuth**. This system is built using a three-pillar foundation combining deep **Semantic RAG pipelines**, **Multi-turn Contextual Memory**, and **Automated Speech Synthesis via gTTS**. It mimics not just his immense technical expertise across *The Art of Computer Programming* ($TAOCP$) and $\text{\TeX}$, but reproduces his signature professorial warmth, scholarly humility, and academic cadence.


---

##  Key Features & Pillars

1. **Cognitive RAG Pillar (Gemini 2.5 Flash):** Uses semantic search algorithms to retrieve exact contextual snippets from Knuth's research papers, public transcripts, and digital typography lectures. Grounded context is automatically translated from third-person biological records into a warm, first-person narrative.
2. **Memory Pillar (Multi-Turn Session Matrix):** Preserves conversation continuity across turns by tracking session history tokens, preventing response degradation when relative pronouns ("he", "it", "this") are invoked.
3. **Audio Interaction Pillar (gTTS Integration):** Fulfills the project's extra credit voice interaction requirements. The system synthesizes Donald Knuth's responses into clear spoken text dynamically using Google Text-to-Speech via a dedicated backend engine, handling playback and state switching seamlessly.
4. **Academic Visual Canvas (React UI):** A beautifully styled frontend viewport applying classic monograph typography (`font-serif-knuth`), ivory panels, and a voice-responsive interactive glowing microphone orb.

---

## 📐 Deep Pipeline Architecture

The system splits its computational boundaries into sequential rendering, processing, retrieval, and cognition layers:

```text
Backend Structure
backend/
├── app/
│   ├── api/                      # Endpoint definitions and routing controllers
│   ├── ingestion/                # Offline processing logic for text data parsing
│   ├── models/                   # Strict structural validation schemas
│   │   ├── chat.py
│   │   ├── request_models.py     # Inbound body schema shapes
│   │   └── response_models.py    # Outbound unified payload structures
│   ├── services/                 # core domain business layers
│   │   ├── gemini_service.py     # Personality engine model integration
│   │   ├── rag_service.py        # Pipeline orchestrator block
│   │   ├── speech_service.py     # Auxiliary audio formatting logic
│   │   ├── tts_service.py        # Text-To-Speech generation gateway
│   │   ├── vector_service.py     # ChromaDB interfaces and storage wrappers
│   │   └── whisper_service.py    # Multi-tier transcription processing
│   ├── config.py                 # Core environment variables management
│   └── main.py                   # App boostrapper and initialization entry point
├── chroma_db/                    # Local persistent storage matrices for embedded vectors
├── data/                         # Historical text files, lecture nodes, and raw materials
├── .env                          # Local secure credentials environment configuration
└── requirements.txt              # Framework configuration lockfile dependencies
Frontend Structure
frontend/
├── node_modules/                 # Client execution external dependency nodes
├── public/                       # Static public assets distribution asset path
│   ├── index.html                # Single-page template chassis shell
│   └── knuth.jpg                 # Text chat bio avatar picture asset
├── src/
│   ├── assets/                   # Theme images and system design files
│   ├── components/               # Modular presentation layouts
│   │   ├── Avatar.jsx            # Professor profiling display circle
│   │   ├── ChatBox.jsx           # Message listing dynamic layout wrapper
│   │   ├── Message.jsx           # Individual stylized bubble text container
│   │   ├── VoiceInput.jsx        # Capture triggers and hardware microphone buttons
│   │   └── VoiceOutput.jsx       # Speaker audio tracks buffer management
│   ├── pages/                    # Explicit full-screen router view states
│   │   ├── Home.jsx              # Landing monographic book-cover layout
│   │   ├── TextChatPage.jsx      # Multi-turn alphanumeric correspondence block
│   │   ├── TextToVoicePage.jsx   # Direct text block vocalization test bench
│   │   └── VoiceChatPage.jsx     # High-fidelity integrated recording orb loop
│   ├── services/                 # Server exchange network brokers
│   │   ├── api.js                # Core communication request fetcher utilities
│   │   ├── speech.js             # Local hardware recording utilities
│   │   └── tts.js                # Frontend client audio decoding pipeline
│   ├── App.css                   # Custom global view stylesheet modifiers
│   ├── App.jsx                   # Central page router engine layout configuration
│   ├── index.js                  # Script bootloader configurations
│   └── main.jsx                  # Main DOM deployment renderer script
├── package-lock.json             # Precise dependency resolution tree log file
└── package.json                  # Front-end script configurations and component version metadata
**Installation & Setup Instructions**
Backend Preparation
Navigate to the server environment directory:

Bash
   cd backend
Create and activate a clean isolated execution sandbox environment:

Bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
Install dependencies:

Bash
   pip install -r requirements.txt
Seed your authentication variables inside an operational .env runtime file:

Code snippet
   GEMINI_API_KEY=your_secured_google_gemini_api_key_string
   FLASK_ENV=development
Seed data sources into vectors by executing your index tracking workflow:

Bash
   python app/ingestion/ingest.py
Fire up the backend server API framework pipeline:

Bash
   python app/main.py
Frontend Configuration
Route your terminal directly to the user dashboard layouts folder:

Bash
   cd frontend
Unpack core interface library elements:

Bash
   npm install
Boot up the local web deployment process container:

Bash
   npm start
