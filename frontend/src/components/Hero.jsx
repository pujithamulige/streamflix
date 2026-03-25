import { useEffect, useState } from "react";
import { getFeatured } from "../services/api";
import VideoModal from "./VideoModal";
import "../styles/hero.css";

export default function Hero() {
  const [movie, setMovie]       = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    getFeatured().then(res => setMovie(res.data[0]));
  }, []);

  if (!movie) return <div className="hero-skeleton" />;

  return (
    <>
      <div
        className="hero"
        style={{ backgroundImage: `url(${movie.image})` }}
      >
        {/* dark gradient overlay */}
        <div className="hero-overlay" />

        <div className="hero-content">
          <div className="hero-badge">Featured Today</div>
          <h1 className="hero-title">{movie.title}</h1>

          <div className="hero-meta">
            <span className="hero-match">{movie.matchPercentage}% Match</span>
            <span className="hero-year">2024</span>
            <span className="hero-rating">HD</span>
            <span className="hero-duration">{movie.duration}</span>
          </div>

          <p className="hero-desc">{movie.description}</p>

          <div className="hero-buttons">
            <button className="btn-play" onClick={() => setShowModal(true)}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="black">
                <path d="M8 5v14l11-7z"/>
              </svg>
              Play
            </button>
            <button className="btn-info">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="white" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              More Info
            </button>
          </div>
        </div>

        {/* bottom fade into page bg */}
        <div className="hero-bottom-fade" />
      </div>

      {showModal && (
        <VideoModal movie={movie} onClose={() => setShowModal(false)} />
      )}
    </>
  );
}