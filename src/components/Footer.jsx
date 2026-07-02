import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-inner container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="footer-logo-icon">🚗</span>
              <span className="footer-logo-name">Driving Mitra</span>
            </div>
            <p className="footer-desc">
              Your trusted partner in learning to drive safely and confidently. Join thousands of students who have mastered the art of driving with us.
            </p>
          </div>
          <div className="footer-links">
            <h4 className="footer-heading">Quick Links</h4>
            <a href="/">Home</a>
            <a href="/about">About Us</a>
            <a href="/feedback">Feedback</a>
            <a href="/login">Login</a>
          </div>
          <div className="footer-links">
            <h4 className="footer-heading">Services</h4>
            <a href="#">Car Training</a>
            <a href="#">Two-Wheeler Training</a>
            <a href="#">Highway Driving</a>
            <a href="#">License Assistance</a>
          </div>
          <div className="footer-links">
            <h4 className="footer-heading">Contact</h4>
            <p>📧 info@drivingmitra.com</p>
            <p>📞 +91 1800-DRIVE</p>
            <p>📍 Pan India Presence</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2024 Driving Mitra. All rights reserved. | Made with ❤️ for safe driving.</p>
        </div>
      </div>
    </footer>
  );
}
