import React, { useState, useRef, useEffect } from 'react';

export default function TextChatPage() {
  // Chat message array state
  const [messages, setMessages] = useState([
    {
      sender: 'knuth',
      text: 'Good day. I am pleased to discuss algorithms, typography, or the analysis of any small problem you find interesting. What shall we consider first?'
    }
  ]);
  
  // Input tracking state
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Reference node to auto-scroll chat window
  const messagesEndRef = useRef(null);

  const suggestions = [
    "Why is TeX version numbered toward π?",
    "Explain literate programming in one paragraph.",
    "What is your favorite algorithm, and why?",
    "How should one read TAOCP?"
  ];

  // Auto-scroll layout function helper
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Send message function handler
  const handleSendMessage = async (textToSend) => {
    if (!textToSend || textToSend.trim() === '') return;

    // 1. Append the user's message to the viewport chat screen locally
    const updatedMessages = [
      ...messages,
      { sender: 'user', text: textToSend }
    ];
    setMessages(updatedMessages);
    setInputValue('');
    setIsLoading(true);

    try {
      // 2. Direct connection pipeline pointing to your active FastAPI dev server port
      const response = await fetch('http://127.0.0.1:8000/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ question: textToSend }),
      });

      if (!response.ok) {
        throw new Error('Network response was not stable');
      }

      const data = await response.json();
      console.log("Incoming Data Structural Schema:", data);

      // 3. Unpack structural mapping directly matching your Swagger layout: data.answer.answer
      const knuthResponseText = data?.answer?.answer || "Forgive me, I processed the query payload but found no legible text fields.";

      setMessages([
        ...updatedMessages,
        { sender: 'knuth', text: knuthResponseText }
      ]);
    } catch (error) {
      console.error("Backend Connection Error Details:", error);
      setMessages([
        ...updatedMessages,
        { sender: 'knuth', text: "Forgive me, but my digital twin engine appears to be encountering a connectivity issue with the server core." }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // Capture Enter-key submissions
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage(inputValue);
    }
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%', minHeight: '720px' }}>
      
      {/* Top Header Labels */}
      <div>
        <div className="font-serif-knuth" style={{ textAlign: 'center', fontSize: '11px', letterSpacing: '0.2em', color: '#A2978E', textTransform: 'uppercase', marginBottom: '4px', marginTop: '10px' }}>
          Chapter II &middot; &sect;3
        </div>
        <h3 className="font-serif-knuth" style={{ textAlign: 'center', fontSize: '24px', color: '#2C2523', fontWeight: '500', marginBottom: '24px' }}>
          A Written Correspondence
        </h3>
        
        {/* DYNAMIC CHAT BOX WINDOW VIEWPORT CONTAINER */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxHeight: '380px', overflowY: 'auto', paddingRight: '4px' }} className="no-scrollbar">
          {messages.map((msg, index) => (
            <div key={index} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start' }}>
              
              {/* Show Avatar Circle only if sender is Knuth */}
              {msg.sender === 'knuth' && (
                <div className="font-serif-knuth" style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#96331B', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 'bold', flexShrink: 0 }}>
                  K
                </div>
              )}
              
              {/* Message Content Bubble Body */}
              <div 
                className="font-serif-knuth shadow-sm"
                style={{ 
                  backgroundColor: msg.sender === 'user' ? '#96331B' : 'white',
                  color: msg.sender === 'user' ? '#FAF7F2' : '#2C2523',
                  border: msg.sender === 'user' ? 'none' : '1px solid #EFEAE2',
                  padding: '14px 16px',
                  borderRadius: '16px',
                  borderTopLeftRadius: msg.sender === 'knuth' ? '0' : '16px',
                  borderTopRightRadius: msg.sender === 'user' ? '0' : '16px',
                  fontSize: '14px',
                  lineHeight: '1.5',
                  maxWidth: '85%',
                  whiteSpace: 'pre-wrap' // Keeps paragraph formatting clean
                }}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {/* DYNAMIC LOADING INDICATOR */}
          {isLoading && (
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', paddingLeft: '44px' }}>
              <span style={{ fontSize: '13px', color: '#8A8077', fontStyle: 'italic' }} className="font-serif-knuth">
                Knuth is writing out code calculations...
              </span>
            </div>
          )}

          {/* Hidden reference point for auto-scrolling */}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Bottom Input Drawer Shell layout */}
      <div style={{ width: '100%', paddingTop: '16px', marginTop: 'auto' }}>
        
        {/* Suggestion Prompt Buttons - Clickable */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
          {messages.length === 1 && suggestions.map((prompt, i) => (
            <button 
              key={i} 
              className="suggestion-chip"
              onClick={() => handleSendMessage(prompt)}
              disabled={isLoading}
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Interactive Text Element Bar */}
        <div style={{ display: 'flex', alignItems: 'center', backgroundColor: 'white', border: '1px solid #EFEAE2', borderRadius: '16px', padding: '6px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <input 
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            placeholder={isLoading ? "Please wait..." : "Ask Donald Knuth..."}
            style={{ flex: 1, border: 'none', padding: '8px 12px', fontSize: '14px', color: '#2C2523', outline: 'none', backgroundColor: 'transparent' }}
          />
          <button 
            onClick={() => handleSendMessage(inputValue)}
            disabled={isLoading || !inputValue.trim()}
            style={{ 
              backgroundColor: inputValue.trim() && !isLoading ? '#96331B' : '#EFEAE2', 
              color: inputValue.trim() && !isLoading ? 'white' : '#7A6F66',
              border: 'none', 
              width: '32px', 
              height: '32px', 
              borderRadius: '12px', 
              cursor: inputValue.trim() && !isLoading ? 'pointer' : 'default', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              fontWeight: 'bold',
              transition: 'all 0.2s ease'
            }}
          >
            ↑
          </button>
        </div>
      </div>

    </div>
  );
}