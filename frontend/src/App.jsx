import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar   from "./components/Navbar";
import Row      from "./components/Row";
import Footer   from "./components/Footer";
import Hero     from "./components/Hero";
import Login    from "./pages/Login";
import Signup   from "./pages/Signup";
import Admin    from "./pages/Admin";
import { ProtectedRoute, AdminRoute } from "./components/ProtectedRoute";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Row title="🔥 Top 10 in Your Country" category="top10"   />
      <Row title="⚡ Action & Thriller"        category="action"  />
      <Row title="😂 Comedy"                   category="comedy"  />
      <Row title="💀 Horror"                   category="horror"  />
      <Row title="🚀 Sci-Fi & Fantasy"         category="scifi"   />
      <Row title="❤️ Romance & Drama"          category="romance" />
      <Row title="🎭 Award Winners"            category="awards"  />
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/login"  element={<Login />}  />
        <Route path="/signup" element={<Signup />} />

        {/* User home — must be logged in */}
        <Route path="/" element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        } />

        {/* Admin page — must be logged in AND be ADMIN */}
        <Route path="/admin" element={
          <AdminRoute>
            <Admin />
          </AdminRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;