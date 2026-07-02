import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import DashboardHeader from '../../components/DashboardHeader';
import '../Dashboard.css';

export default function TraineeInbox() {
  const { currentUser, messages, markMessageRead } = useApp();
  const myMessages = messages.filter(m => m.toRole === 'trainee' && m.toId === currentUser?.id);
  const [selectedMsg, setSelectedMsg] = useState(null);

  const openMessage = (msg) => {
    setSelectedMsg(msg);
    if (!msg.read) markMessageRead(msg.id);
  };

  return (
    <div className="page-wrapper">
      <DashboardHeader role="trainee" />
      <div className="dash-page">
        <div className="container">
          <div className="dash-page-header animate-fadeInUp">
            <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>📬 Inbox</h1>
            <p style={{ color: 'var(--gray-500)' }}>Messages from your trainer</p>
          </div>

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
                <p className="empty-state-text">You'll see messages from your trainer here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
