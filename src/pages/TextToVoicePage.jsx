import React, { useState } from 'react';

export default function TextToVoicePage() {
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [knuthReply, setKnuthReply] = useState("Knuth's written text response will appear here.");
  const [sources, setSources] = useState([]);

  const handleTextSubmit = async (e) => {
    e.preventDefault();
    if (!inputText.trim() || isLoading) return;

    setIsLoading(true);
    setSources([]);
    setKnuthReply("Knuth is formulating a reply...");

    try {
      const response = await fetch("http://127.0.0.1:8000/text-to-voice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: inputText }),
      });

      if (!response.ok) throw new Error(`Server returned error code: ${response.status}`);

      // 1. Extract structural context metadata passed inside custom HTTP response headers
      const textReply = response.headers.get("X-Transcript-Reply");
      const sourcesReply = response.headers.get("X-Sources-Referenced");

      if (textReply) {
        // FIXED: Decode the percentage-encoded text payload from the backend stream safely
        setKnuthReply(decodeURIComponent(textReply));
      }
      
      if (sourcesReply) {
        try { 
          setSources(JSON.parse(sourcesReply)); 
        } catch (e) { 
          setSources([]); 
        }
      }

      // 2. Read the main network response body payload as raw binary data (MPEG audio stream)
      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);

      // 3. Instantiate a native browser audio engine wrapper and play instantly
      const audio = new Audio(audioUrl);
      audio.play();
      
      // 4. Reset input element
      setInputText("");

    } catch (error) {
      console.error("Text-To-Voice connection failure:", error);
      setKnuthReply("Forgive me, but my digital twin core was unable to parse that text packet.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '24px', backgroundColor: '#FAF7F2', minHeight: '100vh', boxSizing: 'border-box' }}>
      
      {/* Header Layout Container */}
      <div style={{ textAlign: 'center', marginBottom: '40px', marginTop: '12px' }}>
        <div style={{ fontSize: '11px', letterSpacing: '0.2em', color: '#A2978E', textTransform: 'uppercase', marginBottom: '4px' }}>
          Chapter III &middot; &sect;2
        </div>
        <h3 style={{ fontSize: '24px', color: '#2C2523', fontWeight: '500', marginBottom: '12px', fontFamily: 'serif' }}>
          A Written Inquiry
        </h3>
        <p style={{ fontSize: '13px', color: '#7A6F66', maxWidth: '340px', margin: '0 auto', lineHeight: '1.5' }}>
          Type your technical inquiry below. Donald Knuth will render a textual response and speak to you directly.
        </p>
      </div>

      {/* Input Box Form Module */}
      <form onSubmit={handleTextSubmit} style={{ maxWidth: '480px', width: '100%', margin: '0 auto 32px auto', display: 'flex', gap: '8px' }}>
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Ask something about algorithms or analysis..."
          disabled={isLoading}
          style={{ flex: 1, padding: '12px 16px', borderRadius: '8px', border: '1px solid #EFEAE2', outline: 'none', fontSize: '14px', backgroundColor: 'white', boxShadow: '0 1px 2px rgba(0,0,0,0.02)' }}
        />
        <button
          type="submit"
          disabled={isLoading || !inputText.trim()}
          style={{ padding: '12px 24px', backgroundColor: '#96331B', color: 'white', border: 'none', borderRadius: '8px', cursor: (isLoading || !inputText.trim()) ? 'not-allowed' : 'pointer', fontWeight: 'bold', fontSize: '14px', transition: 'background-color 0.2s' }}
        >
          {isLoading ? "Thinking..." : "Ask Knuth"}
        </button>
      </form>

      {/* Main Response Dashboard Cards */}
      <div style={{ maxWidth: '480px', width: '100%', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        
        <div style={{ backgroundColor: 'white', border: '1px solid #EFEAE2', padding: '16px', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.01)' }}>
          <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#4A3E39', textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>
            Knuth's Response (Spoken Audio Active)
          </span>
          {/* Added whiteSpace style to preserve line breaks and formatting returned by the RAG system */}
          <p style={{ margin: 0, fontSize: '14px', color: '#2C2523', lineHeight: '1.5', whiteSpace: 'pre-wrap' }}>
            {knuthReply}
          </p>
        </div>

        {/* Vector DB RAG Reference Tracker */}
        {sources.length > 0 && (
          <div style={{ backgroundColor: '#F1EDE6', padding: '12px', borderRadius: '8px', border: '1px dashed #D1C7BD' }}>
            <span style={{ fontSize: '10px', fontWeight: 'bold', color: '#7A6F66', textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>
              Sources Referenced
            </span>
            <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '12px', color: '#5C524A', lineHeight: '1.4' }}>
              {sources.map((src, idx) => (
                <li key={idx} style={{ marginBottom: '4px' }}>
                  {typeof src === 'object' ? JSON.stringify(src) : src}
                </li>
              ))}
            </ul>
          </div>
        )}

      </div>

    </div>
  );
}