import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import DashboardHeader from '../../components/DashboardHeader';
import '../Dashboard.css';

export default function TraineeCompose() {
  const { currentUser, sendMessage, trainers } = useApp();
  const myTrainer = trainers.find(t => t.id === currentUser?.trainerId);
  const [form, setForm] = useState({ subject: '', body: '' });

  const handleSend = (e) => {
    e.preventDefault();
    if (!myTrainer) return;
    sendMessage({
      from: currentUser.name,
      fromRole: 'trainee',
      fromId: currentUser.id,
      to: myTrainer.name,
      toRole: 'trainer',
      toId: myTrainer.id,
      subject: form.subject,
      body: form.body
    });
    setForm({ subject: '', body: '' });
  };

  return (
    <div className="page-wrapper">
      <DashboardHeader role="trainee" />
      <div className="dash-page">
        <div className="container">
          <div className="dash-page-header animate-fadeInUp">
            <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>✍️ Compose Message</h1>
            <p style={{ color: 'var(--gray-500)' }}>Send a message to your trainer</p>
          </div>
          <div className="edit-profile-form animate-fadeInUp stagger-1">
            {myTrainer ? (
              <form onSubmit={handleSend} id="trainee-compose-form">
                <div className="card" style={{ marginBottom: 20, padding: 16, background: 'var(--primary-50)', border: '1px solid var(--primary-200)' }}>
                  <p style={{ fontSize: '0.9rem' }}>
                    <strong>To:</strong> {myTrainer.name} ({myTrainer.specialization})
                  </p>
                </div>
                <div className="form-group">
                  <label className="form-label">Subject</label>
                  <input className="form-input" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} placeholder="Message subject" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea className="form-textarea" value={form.body} onChange={e => setForm({ ...form, body: e.target.value })} placeholder="Type your message..." required style={{ minHeight: 150 }} />
                </div>
                <button type="submit" className="btn btn-primary">📨 Send Message</button>
              </form>
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon">👨‍🏫</div>
                <p className="empty-state-title">No trainer assigned</p>
                <p className="empty-state-text">You'll be able to send messages once a trainer is assigned to you.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
