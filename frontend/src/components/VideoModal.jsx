import { useEffect } from "react";
import "../styles/modal.css";

// Works with all YouTube URL formats:
// https://www.youtube.com/watch?v=XXXXXXXXXXX
// https://youtu.be/XXXXXXXXXXX
// https://www.youtube.com/embed/XXXXXXXXXXX
const getYouTubeId = (url) => {
  if (!url) return null;
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : null;
};

export default function VideoModal({ movie, onClose }) {
  const youtubeId = getYouTubeId(movie.trailerUrl);

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    // Backdrop click → close
    <div className="modal-backdrop" onClick={onClose}>

      {/* Stop clicks inside from closing modal */}
      <div
        className="modal-video-wrap"
        onClick={(e) => e.stopPropagation()}
      >

        {/* Close (X) button */}
        <button className="modal-close" onClick={onClose}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        {/* Movie title */}
        <div className="modal-title-bar">
          <span>{movie.title}</span>
        </div>

        {/* YouTube iframe OR fallback */}
        {youtubeId ? (
          <iframe
            className="modal-video"
            src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1`}
            title={movie.title}
            allow="autoplay; fullscreen; encrypted-media"
            allowFullScreen
            frameBorder="0"
          />
        ) : (
          <div className="modal-no-video">
            <svg viewBox="0 0 24 24" width="52" height="52" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5">
              <rect x="2" y="4" width="20" height="16" rx="2"/>
              <path d="M10 9l5 3-5 3V9z" fill="rgba(255,255,255,0.25)" stroke="none"/>
            </svg>
            <p>Invalid or missing YouTube URL</p>
            <p className="no-video-hint">
              Stored URL: <code>{movie.trailerUrl || "none"}</code>
            </p>
          </div>
        )}

      </div>
    </div>
  );
}