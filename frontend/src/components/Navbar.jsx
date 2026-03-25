import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { logout, getName, getRole } from "../services/auth";
import { getAllMovies } from "../services/api";
import VideoModal from "./VideoModal";
import "../styles/navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const [scrolled, setScrolled]           = useState(false);
  const [dropdownOpen, setDropdownOpen]   = useState(false);
  const [searchOpen, setSearchOpen]       = useState(false);
  const [searchQuery, setSearchQuery]     = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [allMovies, setAllMovies]         = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null); // movie to play

  const dropdownRef = useRef(null);
  const searchRef   = useRef(null);

  const name = getName();
  const role = getRole();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    getAllMovies().then(res => setAllMovies(res.data)).catch(() => {});
  }, []);

  // Close dropdown and search on outside click
  useEffect(() => {
    const onMouseDown = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false);
        setSearchQuery("");
        setSearchResults([]);
      }
    };
    document.addEventListener("mousedown", onMouseDown);
    return () => document.removeEventListener("mousedown", onMouseDown);
  }, []);

  const handleSearch = (e) => {
    const q = e.target.value;
    setSearchQuery(q);
    if (!q.trim()) { setSearchResults([]); return; }
    setSearchResults(
      allMovies
        .filter(m => m.title.toLowerCase().includes(q.toLowerCase()))
        .slice(0, 6)
    );
  };

  // Click on a search result — open VideoModal
  const handleResultClick = (movie) => {
    setSelectedMovie(movie);
    setSearchOpen(false);
    setSearchQuery("");
    setSearchResults([]);
  };

  const handleLogout = () => {
    setDropdownOpen(false);
    logout();
    navigate("/login");
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? "navbar-solid" : ""}`}>

        {/* LEFT */}
        <div className="navbar-left">
          <h1 className="logo">STREAMFLIX</h1>
          <ul className="nav-links">
            <li className="active">Home</li>
            <li>TV Shows</li>
            <li>Movies</li>
            <li>New &amp; Popular</li>
            <li>My List</li>
          </ul>
        </div>

        {/* RIGHT */}
        <div className="navbar-right">

          {/* Search */}
          <div className="search-wrap" ref={searchRef}>
            <div className={`search-box ${searchOpen ? "open" : ""}`}>
              {searchOpen && (
                <input
                  autoFocus
                  type="text"
                  className="search-input"
                  placeholder="Search titles..."
                  value={searchQuery}
                  onChange={handleSearch}
                />
              )}
              <button
                className="icon-btn"
                onClick={() => {
                  setSearchOpen(v => !v);
                  setSearchQuery("");
                  setSearchResults([]);
                }}
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <circle cx="11" cy="11" r="8"/>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
              </button>
            </div>

            {/* Search results dropdown */}
            {searchOpen && searchQuery && (
              <div className="search-results">
                {searchResults.length > 0
                  ? searchResults.map(m => (
                      <div
                        key={m.id}
                        className="search-result-item"
                        onClick={() => handleResultClick(m)}
                      >
                        <img src={m.image} alt={m.title} />
                        <div className="search-result-info">
                          <p className="search-result-title">{m.title}</p>
                          <p className="search-result-cat">{m.category}</p>
                        </div>
                        {/* Play icon hint */}
                        <div className="search-result-play">
                          <svg viewBox="0 0 24 24" width="14" height="14" fill="white">
                            <path d="M8 5v14l11-7z"/>
                          </svg>
                        </div>
                      </div>
                    ))
                  : <p className="search-no-results">No results for "{searchQuery}"</p>
                }
              </div>
            )}
          </div>

          {/* Bell */}
          <button className="icon-btn">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
          </button>

          {/* Admin badge */}
          {role === "ADMIN" && (
            <span className="admin-badge" onClick={() => navigate("/admin")}>Admin</span>
          )}

          {/* Avatar + Dropdown */}
          <div className="user-menu" ref={dropdownRef}>
            <div
              className={`avatar ${dropdownOpen ? "active" : ""}`}
              onClick={() => setDropdownOpen(v => !v)}
            >
              {name ? name.charAt(0).toUpperCase() : "U"}
            </div>

            {dropdownOpen && (
              <div className="dropdown">
                <p className="dropdown-name">{name}</p>
                <p className="dropdown-role">{role}</p>
                <hr className="dropdown-divider" />
                {role === "ADMIN" && (
                  <button
                    className="dropdown-btn"
                    onClick={() => { navigate("/admin"); setDropdownOpen(false); }}
                  >
                    Admin Panel
                  </button>
                )}
                <button className="dropdown-btn logout-btn" onClick={handleLogout}>
                  Sign Out
                </button>
              </div>
            )}
          </div>

        </div>
      </nav>

      {/* VideoModal — opens when a search result is clicked */}
      {selectedMovie && (
        <VideoModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </>
  );
}