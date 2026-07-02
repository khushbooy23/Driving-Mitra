import { useApp } from '../../context/AppContext';
import DashboardHeader from '../../components/DashboardHeader';
import '../Dashboard.css';

export default function OwnerViewRides() {
  const { currentUser, rides } = useApp();
  const schoolRides = rides.filter(r => r.schoolId === currentUser?.schoolId);

  return (
    <div className="page-wrapper">
      <DashboardHeader role="owner" />
      <div className="dash-page">
        <div className="container">
          <div className="dash-page-header animate-fadeInUp">
            <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>🛣️ View Rides</h1>
            <p style={{ color: 'var(--gray-500)' }}>Monitor all rides across your school</p>
          </div>

          {schoolRides.length > 0 ? (
            <div className="table-wrapper animate-fadeInUp stagger-1">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Trainee</th>
                    <th>Trainer</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Duration</th>
                    <th>Route</th>
                    <th>Vehicle</th>
                    <th>Status</th>
                    <th>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {schoolRides.map(r => (
                    <tr key={r.id}>
                      <td>#{r.id}</td>
                      <td>{r.traineeName}</td>
                      <td>{r.trainerName}</td>
                      <td>{r.date}</td>
                      <td>{r.time}</td>
                      <td>{r.duration}</td>
                      <td>{r.route}</td>
                      <td>{r.vehicleName}</td>
                      <td><span className={`badge ${r.status === 'completed' ? 'badge-success' : 'badge-warning'}`}>{r.status}</span></td>
                      <td>{r.notes || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="empty-state card animate-fadeInUp stagger-1">
              <div className="empty-state-icon">🛣️</div>
              <p className="empty-state-title">No rides recorded</p>
              <p className="empty-state-text">Rides will appear when trainers log their sessions</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
