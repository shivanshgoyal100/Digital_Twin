import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="main-viewport-content">

      <div className="text-center">

        <img
          src="/knuth.jpg"
          alt="Donald Knuth"
          className="knuth-hero-image"
        />

        <div className="font-serif-knuth text-[12px] uppercase tracking-[0.3em] text-[#A2978E] mt-4">
          Digital Twin
        </div>

        <h1 className="font-serif-knuth text-5xl mt-3">
          Donald E. Knuth
        </h1>

        <p className="mt-5 text-[#7A6F66] leading-relaxed">
          Ask about algorithms,
          TeX, literate programming,
          mathematical thinking,
          and computer science.
        </p>

      </div>

      <div className="home-buttons">

        <Link
          to="/chat"
          className="knuth-red-btn"
        >
          <span>Written Conversation</span>
          <span>→</span>
        </Link>

        <Link
          to="/voice"
          className="knuth-outline-btn"
        >
          🎙 Voice Conversation
        </Link>

      </div>

    </div>
  );
}