import React, { useState, useRef } from 'react';

export default function VoiceChatPage() {
  const [isRecording, setIsRecording] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [transcript, setTranscript] = useState("Your transcript will appear here.");
  const [knuthReply, setKnuthReply] = useState("Response will appear here.");
  const [sources, setSources] = useState([]); // State array to keep trace of references

  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const startRecording = async () => {
    audioChunksRef.current = [];
    setSources([]); // Clear previous sources on new try
    
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      let options = { mimeType: 'audio/webm' };
      if (!MediaRecorder.isTypeSupported('audio/webm')) {
        options = { mimeType: 'audio/ogg' };
      }

      mediaRecorderRef.current = new MediaRecorder(stream, options);
      
      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorderRef.current.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: mediaRecorderRef.current.mimeType });
        await uploadAudioPayload(audioBlob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorderRef.current.start(250); 
      setIsRecording(true);
      setTranscript("Listening intently... speak now.");
    } catch (err) {
      console.error("Hardware mic hook connection failed:", err);
      setTranscript(`Mic block issue: Please check secure browser permissions.`);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setIsLoading(true);
      setTranscript("Processing voice pattern analysis...");
    }
  };

  const uploadAudioPayload = async (audioBlob) => {
    const formData = new FormData();
    formData.append("file", audioBlob, "user_input_voice.webm");

    try {
      const response = await fetch("http://127.0.0.1:8000/voice", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Server returned error state code: ${response.status}`);
      }

      const data = await response.json();
      
      // Update transcription string layer
      setTranscript(data.transcript || "Speech converted, but text body returned empty.");
      
      // FIX CRASH: Safeguard object nested extraction mapping
      if (data.answer && typeof data.answer === 'object') {
        setKnuthReply(data.answer.answer || "Knowledge core returned no response text.");
        setSources(data.answer.sources || []);
      } else {
        setKnuthReply(data.answer || "Knowledge core returned no response value.");
        setSources([]);
      }

    } catch (error) {
      console.error("Transmission error trace:", error);
      setTranscript("Failed to reach voice engine backend.");
      setKnuthReply("Forgive me, but my digital twin system was unable to unpack the stream data.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOrbToggle = () => {
    if (isLoading) return;
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%', minHeight: '640px', padding: '16px', backgroundColor: '#FAF7F2' }}>
      
      {/* Header Container */}
      <div style={{ textAlign: 'center', marginTop: '12px' }}>
        <div style={{ fontSize: '11px', letterSpacing: '0.2em', color: '#A2978E', textTransform: 'uppercase', marginBottom: '4px' }}>
          Chapter III &middot; &sect;1
        </div>
        <h3 style={{ fontSize: '24px', color: '#2C2523', fontWeight: '500', marginBottom: '12px', fontFamily: 'serif' }}>
          A Spoken Conversation
        </h3>
        <p style={{ fontSize: '13px', color: '#7A6F66', maxWidth: '300px', margin: '0 auto', lineHeight: '1.5' }}>
          Click the orb. Speak naturally. Knuth will reply in kind.
        </p>
      </div>

      {/* Main Large Visual Interactive Orb Element */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '40px 0', position: 'relative' }}>
        {isRecording && (
          <div style={{
            position: 'absolute',
            width: '260px',
            height: '260px',
            borderRadius: '50%',
            backgroundColor: 'rgba(150, 51, 27, 0.1)',
            animation: 'ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite'
          }} />
        )}

        <button
          onClick={handleOrbToggle}
          disabled={isLoading}
          style={{
            position: 'relative',
            width: '180px',
            height: '180px',
            borderRadius: '50%',
            backgroundColor: isRecording ? '#C2410C' : '#96331B',
            border: 'none',
            boxShadow: '0 10px 25px rgba(150, 51, 27, 0.2)',
            cursor: isLoading ? 'not-allowed' : 'pointer',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            transition: 'all 0.3s ease',
            outline: 'none'
          }}
        >
          <span style={{ fontSize: '42px', color: '#FAF7F2' }}>
            {isLoading ? "⏳" : "🎙️"}
          </span>
        </button>
      </div>

      {/* Status Badges and Panels */}
      <div style={{ width: '100%', maxWidth: '400px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
          <div style={{ border: '1px solid #EFEAE2', backgroundColor: 'white', borderRadius: '20px', padding: '6px 16px', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: isRecording ? '#EF4444' : '#A2978E' }} />
            <span style={{ fontSize: '11px', letterSpacing: '0.05em', color: '#4A3E39', fontWeight: '600', textTransform: 'uppercase' }}>
              {isLoading ? "Analyzing..." : isRecording ? "STOP RECORDING" : "TAP TO SPEAK"}
            </span>
          </div>
        </div>

        {/* Output Panel Layout Elements */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ backgroundColor: 'white', border: '1px solid #EFEAE2', padding: '14px', borderRadius: '12px' }}>
            <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#96331B', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>Transcript</span>
            <p style={{ margin: 0, fontSize: '14px', color: '#2C2523', fontStyle: 'italic' }}>"{transcript}"</p>
          </div>

          <div style={{ backgroundColor: 'white', border: '1px solid #EFEAE2', padding: '14px', borderRadius: '12px' }}>
            <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#4A3E39', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>Knuth's Reply</span>
            <p style={{ margin: 0, fontSize: '14px', color: '#2C2523', lineHeight: '1.4' }}>{knuthReply}</p>
          </div>

          {/* Optional: Render your RAG Vector Database Sources cleanly beneath */}
          {sources.length > 0 && (
            <div style={{ backgroundColor: '#F1EDE6', padding: '10px', borderRadius: '8px', border: '1px dashed #D1C7BD' }}>
              <span style={{ fontSize: '10px', fontWeight: 'bold', color: '#7A6F66', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>Sources Referenced</span>
              <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '12px', color: '#5C524A' }}>
                {sources.map((src, idx) => (
                  <li key={idx}>{typeof src === 'object' ? JSON.stringify(src) : src}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}