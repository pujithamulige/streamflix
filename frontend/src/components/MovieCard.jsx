import { useState } from "react";
import "../styles/card.css";
import VideoModal from "./VideoModal";

export default function MovieCard({ movie }) {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="card">

        {/* Base portrait thumbnail */}
        <img src={movie.image} alt={movie.title} />

        {/* Hover card */}
        <div className="card-hover">

          {/* Poster image with title overlay */}
          <div className="thumb-wrap">
            <img src={movie.image} alt={movie.title} />
            <div className="thumb-title">{movie.title}</div>
          </div>

          {/* Info section */}
          <div className="hover-info">

            <div className="icons">

              {/* Play — opens VideoModal */}
              <div
                className="icon icon-play"
                onClick={() => setShowModal(true)}
              >
                <svg viewBox="0 0 24 24" width="14" height="14" fill="#141414">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>

              {/* Add */}
              <div className="icon icon-add">
                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                  <line x1="12" y1="5" x2="12" y2="19"/>
                  <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
              </div>

              {/* Like */}
              <div className="icon icon-like">
                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z"/>
                  <path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
                </svg>
              </div>

              {/* Chevron */}
              <div className="icon icon-down">
                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </div>

            </div>

            <div className="meta">
              <span className="match">{movie.matchPercentage}% Match</span>
              <span className="rating-pill">{movie.rating || "R"}</span>
              <span className="duration">{movie.duration}</span>
            </div>

            <div className="genre">
              {Array.isArray(movie.category)
                ? movie.category.map((g, i) => <span key={i}>{g}</span>)
                : <span>{movie.category}</span>
              }
            </div>

          </div>
        </div>

      </div>

      {/* Video Modal — mounts only when open */}
      {showModal && (
        <VideoModal
          movie={movie}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
}