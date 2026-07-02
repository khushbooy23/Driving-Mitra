import { useApp } from '../../context/AppContext';
import DashboardHeader from '../../components/DashboardHeader';
import '../Dashboard.css';

export default function OwnerHome() {
  const { currentUser, schools, trainers, trainees, vehicles, rides } = useApp();
  const school = schools.find(s => s.id === currentUser?.schoolId);
  const schoolTrainers = trainers.filter(t => t.schoolId === currentUser?.schoolId);
  const schoolTrainees = trainees.filter(t => t.schoolId === currentUser?.schoolId);
  const schoolVehicles = vehicles.filter(v => v.schoolId === currentUser?.schoolId);
  const schoolRides = rides.filter(r => r.schoolId === currentUser?.schoolId);

  return (
    <div className="page-wrapper">
      <DashboardHeader role="owner" />
      <div className="dash-page">
        <div className="container">
          {/* Owner Profile */}
          <div className="profile-card animate-fadeInUp">
            <div className="profile-avatar">{currentUser?.avatar}</div>
            <div className="profile-info">
              <h2 className="profile-name">{currentUser?.name}</h2>
              <p className="profile-role">School Owner</p>
              <div className="profile-details">
                <div className="profile-detail"><span className="profile-detail-icon">📧</span> {currentUser?.email}</div>
                <div className="profile-detail"><span className="profile-detail-icon">📞</span> {currentUser?.phone}</div>
                <div className="profile-detail"><span className="profile-detail-icon">🏫</span> {currentUser?.schoolName}</div>
                <div className="profile-detail"><span className="profile-detail-icon">📅</span> Since {currentUser?.joinedDate}</div>
              </div>
            </div>
          </div>

          {/* School Info */}
          {school && (
            <div className="profile-card animate-fadeInUp stagger-1" style={{ borderLeft: '4px solid var(--primary)' }}>
              <div className="profile-avatar" style={{ background: 'var(--gradient-accent)' }}>🏫</div>
              <div className="profile-info">
                <h2 className="profile-name">{school.name}</h2>
                <p className="profile-role">Driving School</p>
                <div className="profile-details">
                  <div className="profile-detail"><span className="profile-detail-icon">📍</span> {school.address}</div>
                  <div className="profile-detail"><span className="profile-detail-icon">⭐</span> Rating: {school.rating}/5</div>
                  <div className="profile-detail"><span className="profile-detail-icon">💰</span> {school.priceRange}</div>
                  <div className="profile-detail"><span className="profile-detail-icon">📆</span> Est. {school.established}</div>
                </div>
              </div>
            </div>
          )}

          {/* Stats */}
          <div className="dash-stats animate-fadeInUp stagger-2">
            <div className="dash-stat-card">
              <div className="dash-stat-icon blue">👨‍🏫</div>
              <div>
                <div className="dash-stat-num">{schoolTrainers.length}</div>
                <div className="dash-stat-label">Trainers</div>
              </div>
            </div>
            <div className="dash-stat-card">
              <div className="dash-stat-icon green">🎓</div>
              <div>
                <div className="dash-stat-num">{schoolTrainees.length}</div>
                <div className="dash-stat-label">Students</div>
              </div>
            </div>
            <div className="dash-stat-card">
              <div className="dash-stat-icon orange">🚗</div>
              <div>
                <div className="dash-stat-num">{schoolVehicles.length}</div>
                <div className="dash-stat-label">Vehicles</div>
              </div>
            </div>
            <div className="dash-stat-card">
              <div className="dash-stat-icon red">🛣️</div>
              <div>
                <div className="dash-stat-num">{schoolRides.length}</div>
                <div className="dash-stat-label">Total Rides</div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card animate-fadeInUp stagger-3">
            <h3 style={{ marginBottom: '16px', fontSize: '1.2rem' }}>📋 Recent Rides</h3>
            {schoolRides.length > 0 ? (
              <div className="table-wrapper">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Trainee</th>
                      <th>Trainer</th>
                      <th>Date</th>
                      <th>Route</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {schoolRides.slice(-5).reverse().map(r => (
                      <tr key={r.id}>
                        <td>{r.traineeName}</td>
                        <td>{r.trainerName}</td>
                        <td>{r.date}</td>
                        <td>{r.route}</td>
                        <td><span className={`badge ${r.status === 'completed' ? 'badge-success' : 'badge-warning'}`}>{r.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon">🛣️</div>
                <p className="empty-state-title">No rides yet</p>
                <p className="empty-state-text">Rides will appear here once trainers log them</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
