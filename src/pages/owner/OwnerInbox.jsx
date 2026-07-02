import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import DashboardHeader from '../../components/DashboardHeader';
import '../Dashboard.css';

export default function OwnerInbox() {
  const { currentUser, messages, markMessageRead, sendMessage, trainers } = useApp();
  const myMessages = messages.filter(m => m.toRole === 'owner' && m.toId === currentUser?.id);
  const [selectedMsg, setSelectedMsg] = useState(null);
  const [showCompose, setShowCompose] = useState(false);
  const [composeForm, setComposeForm] = useState({ to: '', subject: '', body: '' });

  const schoolTrainers = trainers.filter(t => t.schoolId === currentUser?.schoolId);

  const openMessage = (msg) => {
    setSelectedMsg(msg);
    if (!msg.read) markMessageRead(msg.id);
  };

  const handleSend = (e) => {
    e.preventDefault();
    const trainer = trainers.find(t => t.id === Number(composeForm.to));
    sendMessage({
      from: currentUser.name,
      fromRole: 'owner',
      fromId: currentUser.id,
      to: trainer?.name,
      toRole: 'trainer',
      toId: Number(composeForm.to),
      subject: composeForm.subject,
      body: composeForm.body
    });
    setShowCompose(false);
    setComposeForm({ to: '', subject: '', body: '' });
  };

  return (
    <div className="page-wrapper">
      <DashboardHeader role="owner" />
      <div className="dash-page">
        <div className="container">
          <div className="dash-page-header animate-fadeInUp" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>📬 Inbox</h1>
              <p style={{ color: 'var(--gray-500)' }}>Your messages</p>
            </div>
            <button className="btn btn-primary" onClick={() => setShowCompose(true)} id="compose-btn">✍️ Compose</button>
          </div>

          {showCompose && (
            <div className="modal-overlay" onClick={() => setShowCompose(false)}>
              <div className="modal-content" onClick={e => e.stopPropagation()}>
                <h3 className="modal-title">New Message</h3>
                <form onSubmit={handleSend}>
                  <div className="form-group">
                    <label className="form-label">To (Trainer)</label>
                    <select className="form-select" value={composeForm.to} onChange={e => setComposeForm({ ...composeForm, to: e.target.value })} required>
                      <option value="">Select trainer</option>
                      {schoolTrainers.map(t => (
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
