import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import DashboardHeader from '../../components/DashboardHeader';
import '../Dashboard.css';

export default function TrainerCompleteRide() {
  const { currentUser, rides, completeRide } = useApp();
  const scheduledRides = rides.filter(r => r.trainerId === currentUser?.id && r.status === 'scheduled');
  const [notes, setNotes] = useState({});

  const handleComplete = (rideId) => {
    completeRide(rideId, notes[rideId] || '');
  };

  return (
    <div className="page-wrapper">
      <DashboardHeader role="trainer" />
      <div className="dash-page">
        <div className="container">
          <div className="dash-page-header animate-fadeInUp">
            <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>✅ Complete Ride</h1>
            <p style={{ color: 'var(--gray-500)' }}>Mark scheduled rides as completed</p>
          </div>

          {scheduledRides.length > 0 ? (
            <div className="inbox-list animate-fadeInUp stagger-1">
              {scheduledRides.map(r => (
                <div className="card" key={r.id} style={{ marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
                    <div>
                      <h3 style={{ fontSize: '1.1rem', marginBottom: 4 }}>Ride #{r.id} - {r.traineeName}</h3>
                      <p style={{ fontSize: '0.85rem', color: 'var(--gray-500)' }}>
                        📅 {r.date} • ⏰ {r.time} • ⏱️ {r.duration} • 🛣️ {r.route}
                      </p>
                      <p style={{ fontSize: '0.85rem', color: 'var(--gray-500)' }}>🚗 {r.vehicleName}</p>
                      <div className="form-group" style={{ marginTop: 12, marginBottom: 0 }}>
                        <input
                          className="form-input"
                          placeholder="Add completion notes..."
                          value={notes[r.id] || ''}
                          onChange={e => setNotes({ ...notes, [r.id]: e.target.value })}
                          style={{ maxWidth: 400 }}
                        />
                      </div>
                    </div>
                    <button className="btn btn-success" onClick={() => handleComplete(r.id)} id={`complete-ride-${r.id}`}>
                      ✅ Mark Complete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state card animate-fadeInUp stagger-1">
              <div className="empty-state-icon">✅</div>
              <p className="empty-state-title">No pending rides</p>
              <p className="empty-state-text">All rides are completed! Great job!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
