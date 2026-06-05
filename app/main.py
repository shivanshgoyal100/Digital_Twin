from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from fastapi.encoders import jsonable_encoder

from app.services.rag_service import ask_question
from app.services.whisper_service import transcribe_audio
from app.models.chat import ChatRequest

import io
import os
import json
import urllib.parse  # For converting responses into safe ASCII header values
import numpy as np
import av
import librosa
from gtts import gTTS

app = FastAPI()


# CORS CONFIGURATION (UPDATED FOR DYNAMIC REACTION HEADERS)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    # CRITICAL: Explicitly tells the browser it is allowed to read these custom keys
    expose_headers=["X-Transcript-Reply", "X-Sources-Referenced"]
)


# 1. TEXT CHAT ENDPOINT

@app.post("/chat")
def chat(request: ChatRequest):
    try:
        print(f"💬 [Text Chat] Request text: '{request.question}'")
        answer = ask_question(request.question)
        return {"answer": answer}
    except Exception as e:
        print(f"❌ [Text Chat Error]: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

# -----------------------------
# 2. SPEECH TO TEXT ENDPOINT (WHISPER IN-MEMORY ARR)
# -----------------------------
@app.post("/voice")
async def speech_to_text(file: UploadFile = File(...)):
    try:
        # Read payload bytes completely from network stream
        audio_bytes = await file.read()
        input_size = len(audio_bytes)
        print(f"📦 [Voice Endpoint] Inbound payload: {file.filename} ({input_size} bytes)")

        if input_size < 100:
            raise HTTPException(status_code=400, detail="The audio stream payload sent was empty.")

        # Use PyAV to safely decode the WebM/Ogg/WAV container frames in memory
        try:
            container = av.open(io.BytesIO(audio_bytes))
            stream = container.streams.audio[0]
            
            audio_frames = []
            for frame in container.decode(stream):
                # Convert frame structure to float32 matrix tracking array
                array = frame.to_ndarray().astype(np.float32)
                
                # Dynamic downmixing: If stereo (2 channels), flatten dimensions by averaging axis arrays
                if array.ndim > 1:
                    array = np.mean(array, axis=0)
                # If PyAV unpacks shape blocks as (channels, samples), transpose or squeeze them
                if len(array.shape) > 1 and array.shape[0] == 1:
                    array = array.squeeze(0)
                    
                audio_frames.append(array)
            
            # Combine individual frame arrays into one coherent time-series array
            data = np.concatenate(audio_frames)
            samplerate = stream.rate
            print(f"🎵 [Audio Decoded] Found Sample Rate: {samplerate}Hz | Frame Array Size: {data.shape}")
            
        except Exception as av_err:
            print(f"❌ [AV Container Crash] Unable to demux container stream: {str(av_err)}")
            raise HTTPException(status_code=400, detail="Audio binary data corrupted or unparseable.")

        # Resample the data vector natively to 16kHz layout constraints required by OpenAI Whisper
        if samplerate != 16000:
            print(f"🔄 [Resampling] Transforming frequency lines from {samplerate}Hz to 16000Hz...")
            audio_16k = librosa.resample(data, orig_sr=samplerate, target_sr=16000)
        else:
            audio_16k = data

        # Normalize audio amplitudes between -1.0 and 1.0 to meet Whisper model validation limits
        if np.max(np.abs(audio_16k)) > 0:
            audio_16k = audio_16k / np.max(np.abs(audio_16k))

        # Run Whisper transcription by passing the raw memory array directly!
        print("🎙️ [Whisper Service] Commencing raw array matrix decoding inference passes...")
        transcribed_text = transcribe_audio(audio_16k)
        print(f"✏️ [Whisper Output Result]: '{transcribed_text}'")

        # Feed text straight into your existing RAG model pipeline
        clean_text = transcribed_text.strip() if transcribed_text else ""
        if clean_text:
            rag_answer = ask_question(clean_text)
        else:
            rag_answer = "I could not hear any discernible words. Please try again."

        return {
            "transcript": clean_text,
            "answer": rag_answer
        }

    except Exception as e:
        print(f"💥 [Critical Backend Voice Exception Trace]: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

# -----------------------------
# 3. TEXT TO SPEECH ENDPOINT (FIXED & SECURED FOR HTTP HEADER STANDARDS)
# -----------------------------
@app.post("/text-to-voice")
async def text_to_speech(request: ChatRequest):
    try:
        print(f"✏️ [TTS Inbound] Processing query through RAG core: '{request.question}'")
        
        # 1. Fetch response payload by running it through your active RAG pipeline
        rag_payload = ask_question(request.question)
        
        # 2. Parse structural layout whether ask_question returns a string or dictionary object
        if isinstance(rag_payload, dict):
            reply_text = rag_payload.get("answer", "No response computed by knowledge base.")
            sources = rag_payload.get("sources", [])
        else:
            reply_text = rag_payload
            sources = []

        print(f"🔊 [gTTS Engine] Synthesizing audio stream for: '{reply_text[:50]}...'")

        # 3. Synthesize text into speech layers using gTTS directly into an in-memory byte buffer
        tts = gTTS(text=reply_text, lang='en', slow=False)
        audio_buffer = io.BytesIO()
        tts.write_to_fp(audio_buffer)
        audio_buffer.seek(0)

        # 4. FIX CODES: Clean up Markdown asterisks and URL-encode the string. 
        # This prevents illegal non-ASCII/newline failures inside Uvicorn.
        clean_reply_text = reply_text.replace("*", "")
        safe_encoded_reply = urllib.parse.quote(clean_reply_text)

        headers = {
            "X-Transcript-Reply": safe_encoded_reply,
            "X-Sources-Referenced": json.dumps(jsonable_encoder(sources)),
        }

        # 5. Flush the binary payload down the pipeline stream natively
        return StreamingResponse(
            audio_buffer, 
            media_type="audio/mpeg", 
            headers=headers
        )

    except Exception as e:
        print(f"💥 [Text-To-Voice Route Exception]: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))