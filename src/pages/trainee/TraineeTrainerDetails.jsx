import { useApp } from '../../context/AppContext';
import DashboardHeader from '../../components/DashboardHeader';
import '../Dashboard.css';

export default function TraineeTrainerDetails() {
  const { currentUser, trainers } = useApp();
  const myTrainer = trainers.find(t => t.id === currentUser?.trainerId);

  return (
    <div className="page-wrapper">
      <DashboardHeader role="trainee" />
      <div className="dash-page">
        <div className="container">
          <div className="dash-page-header animate-fadeInUp">
            <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>👨‍🏫 Trainer Details</h1>
            <p style={{ color: 'var(--gray-500)' }}>Information about your assigned trainer</p>
          </div>

          {myTrainer ? (
            <div className="animate-fadeInUp stagger-1">
              <div className="profile-card">
                <div className="profile-avatar" style={{ background: 'var(--gradient-success)' }}>{myTrainer.avatar}</div>
                <div className="profile-info">
                  <h2 className="profile-name">{myTrainer.name}</h2>
                  <p className="profile-role">Your Driving Trainer</p>
                  <div className="profile-details">
                    <div className="profile-detail"><span className="profile-detail-icon">📧</span> {myTrainer.email}</div>
                    <div className="profile-detail"><span className="profile-detail-icon">📞</span> {myTrainer.phone}</div>
                    <div className="profile-detail"><span className="profile-detail-icon">🏫</span> {myTrainer.schoolName}</div>
                    <div className="profile-detail"><span className="profile-detail-icon">🎖️</span> {myTrainer.experience} experience</div>
                    <div className="profile-detail"><span className="profile-detail-icon">🎯</span> {myTrainer.specialization}</div>
                    <div className="profile-detail"><span className="profile-detail-icon">⭐</span> Rating: {myTrainer.rating}/5</div>
                    <div className="profile-detail"><span className="profile-detail-icon">✅</span> {myTrainer.completedRides} rides completed</div>
                    <div className="profile-detail"><span className="profile-detail-icon">📜</span> License: {myTrainer.licenseNo}</div>
                  </div>
                </div>
              </div>

              {myTrainer.bio && (
                <div className="card" style={{ marginTop: 20 }}>
                  <h3 style={{ marginBottom: 12 }}>📝 About Trainer</h3>
                  <p style={{ color: 'var(--gray-600)', lineHeight: 1.7 }}>{myTrainer.bio}</p>
                </div>
              )}
            </div>
          ) : (
            <div className="empty-state card animate-fadeInUp stagger-1">
              <div className="empty-state-icon">👨‍🏫</div>
              <p className="empty-state-title">No trainer assigned yet</p>
              <p className="empty-state-text">The school owner will assign a trainer to you soon</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
