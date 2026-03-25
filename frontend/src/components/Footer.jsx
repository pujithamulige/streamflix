import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer-contact">
        Questions? <a href="tel:000-800-919-1694">Call 000-800-919-1694</a>
      </p>

      <div className="footer-grid">
        <span>FAQ</span>
        <span>Help Center</span>
        <span>Account</span>
        <span>Media Center</span>
        <span>Investor Relations</span>
        <span>Jobs</span>
        <span>Redeem Gift Cards</span>
        <span>Buy Gift Cards</span>
        <span>Ways to Watch</span>
        <span>Terms of Use</span>
        <span>Privacy</span>
        <span>Cookie Preferences</span>
        <span>Corporate Information</span>
        <span>Contact Us</span>
        <span>Speed Test</span>
        <span>Legal Notices</span>
      </div>

      <div className="footer-lang">
        <select>
          <option>🌐 English</option>
          <option>हिन्दी</option>
          <option>తెలుగు</option>
        </select>
      </div>

      <p className="footer-copy">© 2025 Streamflix, Inc.</p>
    </footer>
  );
}