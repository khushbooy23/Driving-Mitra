import { useApp } from '../../context/AppContext';
import DashboardHeader from '../../components/DashboardHeader';
import '../Dashboard.css';

export default function TrainerHome() {
  const { currentUser, rides, trainees } = useApp();
  const myRides = rides.filter(r => r.trainerId === currentUser?.id);
  const myTrainees = trainees.filter(t => t.trainerId === currentUser?.id);
  const completedRides = myRides.filter(r => r.status === 'completed');
  const scheduledRides = myRides.filter(r => r.status === 'scheduled');

  return (
    <div className="page-wrapper">
      <DashboardHeader role="trainer" />
      <div className="dash-page">
        <div className="container">
          {/* Trainer Profile */}
          <div className="profile-card animate-fadeInUp">
            <div className="profile-avatar">{currentUser?.avatar}</div>
            <div className="profile-info">
              <h2 className="profile-name">{currentUser?.name}</h2>
              <p className="profile-role">Driving Trainer</p>
              <div className="profile-details">
                <div className="profile-detail"><span className="profile-detail-icon">📧</span> {currentUser?.email}</div>
                <div className="profile-detail"><span className="profile-detail-icon">📞</span> {currentUser?.phone}</div>
                <div className="profile-detail"><span className="profile-detail-icon">🏫</span> {currentUser?.schoolName}</div>
                <div className="profile-detail"><span className="profile-detail-icon">🎖️</span> {currentUser?.experience} experience</div>
                <div className="profile-detail"><span className="profile-detail-icon">📜</span> License: {currentUser?.licenseNo}</div>
                <div className="profile-detail"><span className="profile-detail-icon">⭐</span> Rating: {currentUser?.rating}/5</div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="dash-stats animate-fadeInUp stagger-1">
            <div className="dash-stat-card">
              <div className="dash-stat-icon blue">🎓</div>
              <div>
                <div className="dash-stat-num">{myTrainees.length}</div>
                <div className="dash-stat-label">Students</div>
              </div>
            </div>
            <div className="dash-stat-card">
              <div className="dash-stat-icon green">✅</div>
              <div>
                <div className="dash-stat-num">{completedRides.length}</div>
                <div className="dash-stat-label">Completed Rides</div>
              </div>
            </div>
            <div className="dash-stat-card">
              <div className="dash-stat-icon orange">📋</div>
              <div>
                <div className="dash-stat-num">{scheduledRides.length}</div>
                <div className="dash-stat-label">Scheduled</div>
              </div>
            </div>
            <div className="dash-stat-card">
              <div className="dash-stat-icon red">🛣️</div>
              <div>
                <div className="dash-stat-num">{myRides.length}</div>
                <div className="dash-stat-label">Total Rides</div>
              </div>
            </div>
          </div>

          {/* My Students */}
          <div className="card animate-fadeInUp stagger-2">
            <h3 style={{ marginBottom: 16, fontSize: '1.2rem' }}>🎓 My Students</h3>
            {myTrainees.length > 0 ? (
              <div className="table-wrapper">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Course</th>
                      <th>Phone</th>
                      <th>Enrolled</th>
                      <th>Progress</th>
                    </tr>
                  </thead>
                  <tbody>
                    {myTrainees.map(t => (
                      <tr key={t.id}>
                        <td><strong>{t.name}</strong></td>
                        <td>{t.course}</td>
                        <td>{t.phone}</td>
                        <td>{t.enrollDate}</td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div style={{ flex: 1, maxWidth: 120, height: 8, background: 'var(--gray-200)', borderRadius: 4, overflow: 'hidden' }}>
                              <div style={{ width: `${t.progress}%`, height: '100%', background: 'var(--gradient-primary)', borderRadius: 4 }} />
                            </div>
                            <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>{t.progress}%</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon">🎓</div>
                <p className="empty-state-title">No students assigned</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
