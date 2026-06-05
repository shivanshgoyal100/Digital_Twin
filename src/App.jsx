import React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import TextChatPage from './pages/TextChatPage';
import VoiceChatPage from './pages/VoiceChatPage';
import TextToVoicePage from './pages/TextToVoicePage'; // 1. Imported your new component

export default function App() {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <div className="app-viewport-chassis">
      
      {/* TOP BRANDING BAR */}
      <header className="branding-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div className="font-serif-knuth" style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#96331B', color: '#FAF7F2', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', fontWeight: 'bold' }}>
            K
          </div>
          <div>
            <h1 className="font-serif-knuth" style={{ fontSize: '16px', fontWeight: 'bold', lineHeight: '1.2' }}>Knuth</h1>
            <p style={{ fontSize: '10px', letterSpacing: '0.1em', color: '#8A8077', textTransform: 'uppercase', fontWeight: '600' }}>Digital Twin</p>
          </div>
        </div>

        {/* Navigation Tab Icons */}
        <div className="nav-pill-box">
          <Link to="/" className={`nav-pill-btn ${currentPath === '/' ? 'active' : ''}`} style={{ color: currentPath === '/' ? '#96331B' : '#8A8077' }}>
            📖
          </Link>
          <Link to="/chat" className={`nav-pill-btn ${currentPath === '/chat' ? 'active' : ''}`} style={{ color: currentPath === '/chat' ? '#96331B' : '#8A8077' }}>
            💬
          </Link>
          {/* 2. Added navigation icon button for your dedicated Text-To-Speech page */}
          <Link to="/text-to-voice" className={`nav-pill-btn ${currentPath === '/text-to-voice' ? 'active' : ''}`} style={{ color: currentPath === '/text-to-voice' ? '#96331B' : '#8A8077' }}>
            ✏️
          </Link>
          <Link to="/voice" className={`nav-pill-btn ${currentPath === '/voice' ? 'active' : ''}`} style={{ color: currentPath === '/voice' ? '#96331B' : '#8A8077' }}>
            🎙️
          </Link>
        </div>
      </header>

      {/* COMPONENT CONTENT CORE ROUTER VIEWPORT */}
      <main className="main-viewport-content no-scrollbar">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/chat" element={<TextChatPage />} />
          <Route path="/text-to-voice" element={<TextToVoicePage />} /> {/* 3. Connected the path mapping */}
          <Route path="/voice" element={<VoiceChatPage />} />
        </Routes>
      </main>

      {/* TRADITIONAL SYSTEM FOOTER TERMINAL */}
      <footer className="system-dark-footer">
        <Link to="/" className="system-footer-backbtn">
          ‹ Home
        </Link>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', color: '#a3a3a3', fontSize: '16px' }}>
          <span>🎙️</span>
          <span>🔄</span>
          <span style={{ fontFamily: 'monospace', fontWeight: '300' }}>/</span>
          <span>📤</span>
        </div>
      </footer>

    </div>
  );
}