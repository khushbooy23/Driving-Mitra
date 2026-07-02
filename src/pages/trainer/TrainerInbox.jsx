import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import DashboardHeader from '../../components/DashboardHeader';
import '../Dashboard.css';

export default function TrainerInbox() {
  const { currentUser, messages, markMessageRead, sendMessage, trainees } = useApp();
  const myMessages = messages.filter(m => m.toRole === 'trainer' && m.toId === currentUser?.id);
  const [selectedMsg, setSelectedMsg] = useState(null);
  const [showCompose, setShowCompose] = useState(false);
  const myTrainees = trainees.filter(t => t.trainerId === currentUser?.id);
  const [composeForm, setComposeForm] = useState({ to: '', toRole: 'trainee', subject: '', body: '' });

  const openMessage = (msg) => {
    setSelectedMsg(msg);
    if (!msg.read) markMessageRead(msg.id);
  };

  const handleSend = (e) => {
    e.preventDefault();
    const target = myTrainees.find(t => t.id === Number(composeForm.to));
    sendMessage({
      from: currentUser.name,
      fromRole: 'trainer',
      fromId: currentUser.id,
      to: target?.name,
      toRole: 'trainee',
      toId: Number(composeForm.to),
      subject: composeForm.subject,
      body: composeForm.body
    });
    setShowCompose(false);
    setComposeForm({ to: '', toRole: 'trainee', subject: '', body: '' });
  };

  return (
    <div className="page-wrapper">
      <DashboardHeader role="trainer" />
      <div className="dash-page">
        <div className="container">
          <div className="dash-page-header animate-fadeInUp" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>📬 Inbox</h1>
              <p style={{ color: 'var(--gray-500)' }}>Your messages</p>
            </div>
            <button className="btn btn-primary" onClick={() => setShowCompose(true)}>✍️ Compose</button>
          </div>

          {showCompose && (
            <div className="modal-overlay" onClick={() => setShowCompose(false)}>
              <div className="modal-content" onClick={e => e.stopPropagation()}>
                <h3 className="modal-title">New Message</h3>
                <form onSubmit={handleSend}>
                  <div className="form-group">
                    <label className="form-label">To (Student)</label>
                    <select className="form-select" value={composeForm.to} onChange={e => setComposeForm({ ...composeForm, to: e.target.value })} required>
                      <option value="">Select student</option>
                      {myTrainees.map(t => (
                        <option key={t.id} value={t.id}>{t.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Subject</label>
                    <input className="form-input" value={composeForm.subject} onChange={e => setComposeForm({ ...composeForm, subject: e.target.value })} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Message</label>
                    <textarea className="form-textarea" value={composeForm.body} onChange={e => setComposeForm({ ...composeForm, body: e.target.value })} required />
                  </div>
                  <div style={{ display: 'flex', gap: 12 }}>
                    <button type="submit" className="btn btn-primary">Send</button>
                    <button type="button" className="btn btn-secondary" onClick={() => setShowCompose(false)}>Cancel</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {selectedMsg && (
            <div className="modal-overlay" onClick={() => setSelectedMsg(null)}>
              <div className="modal-content" onClick={e => e.stopPropagation()}>
                <h3 className="modal-title">{selectedMsg.subject}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--gray-500)', marginBottom: 16 }}>
                  From: <strong>{selectedMsg.from}</strong> ({selectedMsg.fromRole}) • {selectedMsg.date}
                </p>
                <p style={{ lineHeight: 1.7 }}>{selectedMsg.body}</p>
                <button className="btn btn-secondary" onClick={() => setSelectedMsg(null)} style={{ marginTop: 20 }}>Close</button>
              </div>
            </div>
          )}

          <div className="inbox-list animate-fadeInUp stagger-1">
            {myMessages.length > 0 ? myMessages.map(m => (
              <div key={m.id} className={`inbox-item ${!m.read ? 'unread' : ''}`} onClick={() => openMessage(m)}>
                <div className="inbox-item-header">
                  <span className="inbox-from">📩 {m.from}</span>
                  <span className="inbox-date">{m.date}</span>
                </div>
                <div className="inbox-subject">{m.subject}</div>
                <div className="inbox-preview">{m.body}</div>
              </div>
            )) : (
              <div className="empty-state card">
                <div className="empty-state-icon">📭</div>
                <p className="empty-state-title">Inbox is empty</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
