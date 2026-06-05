import { useState } from "react";
import axios from "axios";

export default function VoiceInput({ setQuestion }) {
  const [recording, setRecording] = useState(false);

  const startRecording = async () => {
    try {
      // 1. Get microphone stream
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      // 2. IMPORTANT: correct format (NOT wav)
      const recorder = new MediaRecorder(stream, {
        mimeType: "audio/webm",
      });

      let chunks = [];

      recorder.ondataavailable = (e) => {
        chunks.push(e.data);
      };

      recorder.onstop = async () => {
        // 3. Correct blob format
        const blob = new Blob(chunks, {
          type: "audio/webm",
        });

        const formData = new FormData();
        formData.append("file", blob, "voice.webm");

        try {
          const response = await axios.post(
            "http://127.0.0.1:8000/speech",
            formData,
            {
              headers: {
                "Content-Type": "multipart/form-data",
              },
            }
          );

          setQuestion(response.data.text);
        } catch (err) {
          console.error("Speech API error:", err);
        }

        // 4. Stop mic properly
        stream.getTracks().forEach((track) => track.stop());
      };

      recorder.start();
      setRecording(true);

      // 5. Auto stop after 5 seconds
      setTimeout(() => {
        recorder.stop();
        setRecording(false);
      }, 5000);
    } catch (err) {
      console.error("Microphone error:", err);
      alert("Microphone access denied or unavailable.");
    }
  };

  return (
    <button onClick={startRecording}>
      {recording ? "🎤 Recording..." : "🎤 Speak"}
    </button>
  );
}