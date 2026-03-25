import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getAllMovies,
  createMovie,
  updateMovie,
  deleteMovie,
} from "../services/api";
import { getName, logout } from "../services/auth";
import "../styles/admin.css";

const EMPTY_FORM = {
  title: "",
  image: "",
  description: "",
  duration: "",
  matchPercentage: "",
  category: "action",
  trailerUrl: "",
  featured: false,
};

const CATEGORIES = [
  "top10", "action", "comedy", "horror", "scifi", "romance", "awards",
];

export default function Admin() {
  const navigate = useNavigate();
  const [movies, setMovies]       = useState([]);
  const [loading, setLoading]     = useState(true);
  const [form, setForm]           = useState(EMPTY_FORM);
  const [editId, setEditId]       = useState(null);
  const [showForm, setShowForm]   = useState(false);
  const [search, setSearch]       = useState("");
  const [filterCat, setFilterCat] = useState("all");
  const [toast, setToast]         = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const name = getName();

  // Load movies
  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = () => {
    setLoading(true);
    getAllMovies()
      .then(res => setMovies(res.data))
      .catch(() => showToast("Failed to load movies", "error"))
      .finally(() => setLoading(false));
  };

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Open form for add
  const handleAdd = () => {
    setForm(EMPTY_FORM);
    setEditId(null);
    setShowForm(true);
  };

  // Open form for edit
  const handleEdit = (movie) => {
    setForm({
      title:           movie.title || "",
      image:           movie.image || "",
      description:     movie.description || "",
      duration:        movie.duration || "",
      matchPercentage: movie.matchPercentage || "",
      category:        movie.category || "action",
      trailerUrl:      movie.trailerUrl || "",
      featured:        movie.featured || false,
    });
    setEditId(movie.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Submit form (add or update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      matchPercentage: parseInt(form.matchPercentage) || 0,
    };
    try {
      if (editId) {
        await updateMovie(editId, payload);
        showToast("Movie updated successfully!");
      } else {
        await createMovie(payload);
        showToast("Movie added successfully!");
      }
      setShowForm(false);
      setForm(EMPTY_FORM);
      setEditId(null);
      fetchMovies();
    } catch {
      showToast("Something went wrong", "error");
    }
  };

  // Delete movie
  const handleDelete = async (id) => {
    try {
      await deleteMovie(id);
      showToast("Movie deleted!");
      setDeleteConfirm(null);
      fetchMovies();
    } catch {
      showToast("Failed to delete", "error");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Filtered movies
  const filtered = movies.filter(m => {
    const matchSearch = m.title.toLowerCase().includes(search.toLowerCase());
    const matchCat    = filterCat === "all" || m.category === filterCat;
    return matchSearch && matchCat;
  });

  return (
    <div className="admin-page">

      {/* ── SIDEBAR ── */}
      <aside className="admin-sidebar">
        <h1 className="admin-logo">STREAMFLIX</h1>
        <p className="admin-welcome">Welcome, {name}</p>

        <nav className="admin-nav">
          <div className="admin-nav-item active">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
            Movies
          </div>
          <div className="admin-nav-item" onClick={() => navigate("/")}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
            Home
          </div>
          <div className="admin-nav-item logout" onClick={handleLogout}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            Sign Out
          </div>
        </nav>

        <div className="admin-stats">
          <div className="stat-card">
            <p className="stat-num">{movies.length}</p>
            <p className="stat-label">Total Movies</p>
          </div>
          <div className="stat-card">
            <p className="stat-num">{movies.filter(m => m.featured).length}</p>
            <p className="stat-label">Featured</p>
          </div>
          <div className="stat-card">
            <p className="stat-num">{CATEGORIES.length}</p>
            <p className="stat-label">Categories</p>
          </div>
        </div>
      </aside>

      {/* ── MAIN ── */}
      <main className="admin-main">

        {/* Toast */}
        {toast && (
          <div className={`toast ${toast.type}`}>{toast.msg}</div>
        )}

        {/* Header */}
        <div className="admin-header">
          <div>
            <h2 className="admin-title">Movie Management</h2>
            <p className="admin-subtitle">{movies.length} movies in the database</p>
          </div>
          <button className="btn-add" onClick={handleAdd}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Add Movie
          </button>
        </div>

        {/* ── ADD / EDIT FORM ── */}
        {showForm && (
          <div className="admin-form-wrap">
            <div className="admin-form-header">
              <h3>{editId ? "Edit Movie" : "Add New Movie"}</h3>
              <button className="btn-close" onClick={() => { setShowForm(false); setEditId(null); }}>✕</button>
            </div>

            <form onSubmit={handleSubmit} className="admin-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Title *</label>
                  <input
                    required
                    type="text"
                    placeholder="Movie title"
                    value={form.title}
                    onChange={e => setForm({ ...form, title: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Category *</label>
                  <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                    {CATEGORIES.map(c => (
                      <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Duration</label>
                  <input
                    type="text"
                    placeholder="e.g. 2h 30m"
                    value={form.duration}
                    onChange={e => setForm({ ...form, duration: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Match %</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    placeholder="e.g. 95"
                    value={form.matchPercentage}
                    onChange={e => setForm({ ...form, matchPercentage: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group full">
                <label>Poster Image URL *</label>
                <input
                  required
                  type="url"
                  placeholder="https://image.tmdb.org/..."
                  value={form.image}
                  onChange={e => setForm({ ...form, image: e.target.value })}
                />
              </div>

              <div className="form-group full">
                <label>Trailer URL (YouTube)</label>
                <input
                  type="url"
                  placeholder="https://www.youtube.com/watch?v=..."
                  value={form.trailerUrl}
                  onChange={e => setForm({ ...form, trailerUrl: e.target.value })}
                />
              </div>

              <div className="form-group full">
                <label>Description</label>
                <textarea
                  rows="3"
                  placeholder="Movie description..."
                  value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })}
                />
              </div>

              <div className="form-group full">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={e => setForm({ ...form, featured: e.target.checked })}
                  />
                  <span>Featured (show in hero section)</span>
                </label>
              </div>

              {/* Image preview */}
              {form.image && (
                <div className="form-preview">
                  <img src={form.image} alt="Preview" onError={e => e.target.style.display = "none"} />
                </div>
              )}

              <div className="form-actions">
                <button type="button" className="btn-cancel" onClick={() => { setShowForm(false); setEditId(null); }}>
                  Cancel
                </button>
                <button type="submit" className="btn-save">
                  {editId ? "Update Movie" : "Add Movie"}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ── FILTERS ── */}
        <div className="admin-filters">
          <input
            type="text"
            className="filter-search"
            placeholder="Search movies..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <div className="filter-cats">
            <button
              className={filterCat === "all" ? "cat-btn active" : "cat-btn"}
              onClick={() => setFilterCat("all")}
            >All</button>
            {CATEGORIES.map(c => (
              <button
                key={c}
                className={filterCat === c ? "cat-btn active" : "cat-btn"}
                onClick={() => setFilterCat(c)}
              >
                {c.charAt(0).toUpperCase() + c.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* ── MOVIE TABLE ── */}
        {loading ? (
          <div className="admin-loading">Loading movies...</div>
        ) : (
          <div className="movie-table-wrap">
            <table className="movie-table">
              <thead>
                <tr>
                  <th>Poster</th>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Duration</th>
                  <th>Match</th>
                  <th>Featured</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="table-empty">No movies found</td>
                  </tr>
                ) : (
                  filtered.map(movie => (
                    <tr key={movie.id}>
                      <td>
                        <img className="table-poster" src={movie.image} alt={movie.title} />
                      </td>
                      <td className="table-title">{movie.title}</td>
                      <td><span className="table-cat">{movie.category}</span></td>
                      <td className="table-muted">{movie.duration || "—"}</td>
                      <td>
                        <span className="table-match">{movie.matchPercentage}%</span>
                      </td>
                      <td>
                        {movie.featured
                          ? <span className="badge-yes">Yes</span>
                          : <span className="badge-no">No</span>
                        }
                      </td>
                      <td>
                        <div className="table-actions">
                          <button className="btn-edit" onClick={() => handleEdit(movie)}>
                            Edit
                          </button>
                          <button className="btn-delete" onClick={() => setDeleteConfirm(movie.id)}>
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {/* ── DELETE CONFIRM MODAL ── */}
      {deleteConfirm && (
        <div className="modal-backdrop" onClick={() => setDeleteConfirm(null)}>
          <div className="confirm-modal" onClick={e => e.stopPropagation()}>
            <h3>Delete Movie?</h3>
            <p>This action cannot be undone.</p>
            <div className="confirm-actions">
              <button className="btn-cancel" onClick={() => setDeleteConfirm(null)}>Cancel</button>
              <button className="btn-delete-confirm" onClick={() => handleDelete(deleteConfirm)}>Delete</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}