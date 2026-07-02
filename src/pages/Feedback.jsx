import { useState } from 'react';
import { useApp } from '../context/AppContext';
import PublicHeader from '../components/PublicHeader';
import Footer from '../components/Footer';
import './Feedback.css';

export default function Feedback() {
  const { feedbacks, addFeedback } = useApp();
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [rating, setRating] = useState(5);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !message) return;
    addFeedback({ name, message, rating });
    setName(''); setMessage(''); setRating(5);
  };

  const renderStars = (r) => '⭐'.repeat(r) + '☆'.repeat(5 - r);

  return (
    <div className="page-wrapper">
      <PublicHeader />

      <section className="feedback-hero" id="feedback-hero">
        <div className="container">
          <h1 className="feedback-hero-title animate-fadeInUp">Feedback & Reviews</h1>
          <p className="feedback-hero-desc animate-fadeInUp stagger-1">
            See what our students say about their learning experience
          </p>
        </div>
      </section>

      <section className="feedback-content" id="feedback-content">
        <div className="container">
          <div className="feedback-layout">
            <div className="feedback-form-section animate-fadeInUp">
              <div className="card">
                <h2 className="feedback-form-title">Share Your Experience</h2>
                <p className="feedback-form-desc">We value your feedback! Help us improve.</p>
                <form onSubmit={handleSubmit} id="feedback-form">
                  <div className="form-group">
                    <label className="form-label">Your Name</label>
                    <input className="form-input" type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Enter your name" required id="feedback-name" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Rating</label>
                    <div className="rating-select">
                      {[1, 2, 3, 4, 5].map(r => (
                        <button
                          key={r}
                          type="button"
                          className={`rating-btn ${rating >= r ? 'active' : ''}`}
                          onClick={() => setRating(r)}
                          id={`rating-${r}`}
                        >
                          ⭐
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Your Feedback</label>
                    <textarea className="form-textarea" value={message} onChange={e => setMessage(e.target.value)} placeholder="Tell us about your experience..." required id="feedback-message" />
                  </div>
                  <button type="submit" className="btn btn-primary" id="feedback-submit">
                    💬 Submit Feedback
                  </button>
                </form>
              </div>
            </div>

            <div className="feedback-list-section">
              <h2 className="feedback-list-title">What People Say</h2>
              <div className="feedback-list">
                {feedbacks.map((fb, index) => (
                  <div className="feedback-item animate-fadeInUp" key={fb.id} style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="feedback-item-header">
                      <div className="feedback-avatar">
                        {fb.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h4 className="feedback-name">{fb.name}</h4>
                        <span className="feedback-date">{fb.date}</span>
                      </div>
                      <span className="feedback-stars">{renderStars(fb.rating)}</span>
                    </div>
                    <p className="feedback-text">{fb.message}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
