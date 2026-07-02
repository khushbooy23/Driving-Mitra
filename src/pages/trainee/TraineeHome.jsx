import { useApp } from '../../context/AppContext';
import DashboardHeader from '../../components/DashboardHeader';
import '../Dashboard.css';

export default function TraineeHome() {
  const { currentUser, rides, trainers } = useApp();
  const myRides = rides.filter(r => r.traineeId === currentUser?.id);
  const myTrainer = trainers.find(t => t.id === currentUser?.trainerId);
  const completedRides = myRides.filter(r => r.status === 'completed');
  const scheduledRides = myRides.filter(r => r.status === 'scheduled');

  return (
    <div className="page-wrapper">
      <DashboardHeader role="trainee" />
      <div className="dash-page">
        <div className="container">
          {/* Trainee Profile */}
          <div className="profile-card animate-fadeInUp">
            <div className="profile-avatar">{currentUser?.avatar}</div>
            <div className="profile-info">
              <h2 className="profile-name">{currentUser?.name}</h2>
              <p className="profile-role">Trainee</p>
              <div className="profile-details">
                <div className="profile-detail"><span className="profile-detail-icon">📧</span> {currentUser?.email}</div>
                <div className="profile-detail"><span className="profile-detail-icon">📞</span> {currentUser?.phone}</div>
                <div className="profile-detail"><span className="profile-detail-icon">🏫</span> {currentUser?.schoolName}</div>
                <div className="profile-detail"><span className="profile-detail-icon">📚</span> {currentUser?.course}</div>
                <div className="profile-detail"><span className="profile-detail-icon">📅</span> Enrolled: {currentUser?.enrollDate}</div>
                <div className="profile-detail"><span className="profile-detail-icon">👨‍🏫</span> Trainer: {currentUser?.trainerName || 'Not assigned'}</div>
              </div>
            </div>
          </div>

          {/* Progress */}
          <div className="card animate-fadeInUp stagger-1" style={{ marginBottom: 24 }}>
            <h3 style={{ marginBottom: 16, fontSize: '1.1rem' }}>📊 Your Progress</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ flex: 1, height: 20, background: 'var(--gray-200)', borderRadius: 10, overflow: 'hidden' }}>
                <div style={{
                  width: `${currentUser?.progress || 0}%`,
                  height: '100%',
                  background: 'var(--gradient-primary)',
                  borderRadius: 10,
                  transition: 'width 0.5s ease'
                }} />
              </div>
              <span style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--primary)' }}>{currentUser?.progress || 0}%</span>
            </div>
          </div>

          {/* Stats */}
          <div className="dash-stats animate-fadeInUp stagger-2">
            <div className="dash-stat-card">
              <div className="dash-stat-icon blue">🛣️</div>
              <div>
                <div className="dash-stat-num">{myRides.length}</div>
                <div className="dash-stat-label">Total Rides</div>
              </div>
            </div>
            <div className="dash-stat-card">
              <div className="dash-stat-icon green">✅</div>
              <div>
                <div className="dash-stat-num">{completedRides.length}</div>
                <div className="dash-stat-label">Completed</div>
              </div>
            </div>
            <div className="dash-stat-card">
              <div className="dash-stat-icon orange">📋</div>
              <div>
                <div className="dash-stat-num">{scheduledRides.length}</div>
                <div className="dash-stat-label">Upcoming</div>
              </div>
            </div>
          </div>

          {/* Upcoming Rides */}
          <div className="card animate-fadeInUp stagger-3">
            <h3 style={{ marginBottom: 16, fontSize: '1.2rem' }}>📅 Upcoming Rides</h3>
            {scheduledRides.length > 0 ? (
              <div className="table-wrapper">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Duration</th>
                      <th>Route</th>
                      <th>Vehicle</th>
                      <th>Trainer</th>
                    </tr>
                  </thead>
                  <tbody>
                    {scheduledRides.map(r => (
                      <tr key={r.id}>
                        <td>{r.date}</td>
                        <td>{r.time}</td>
                        <td>{r.duration}</td>
                        <td>{r.route}</td>
                        <td>{r.vehicleName}</td>
                        <td>{r.trainerName}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon">📅</div>
                <p className="empty-state-title">No upcoming rides</p>
                <p className="empty-state-text">Your trainer will schedule rides for you</p>
              </div>
            )}
          </div>

          {/* Ride History */}
          <div className="card animate-fadeInUp stagger-4" style={{ marginTop: 24 }}>
            <h3 style={{ marginBottom: 16, fontSize: '1.2rem' }}>📖 Ride History</h3>
            {completedRides.length > 0 ? (
              <div className="table-wrapper">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Route</th>
                      <th>Duration</th>
                      <th>Vehicle</th>
                      <th>Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {completedRides.map(r => (
                      <tr key={r.id}>
                        <td>{r.date}</td>
                        <td>{r.route}</td>
                        <td>{r.duration}</td>
                        <td>{r.vehicleName}</td>
                        <td>{r.notes || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon">📖</div>
                <p className="empty-state-title">No completed rides yet</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
