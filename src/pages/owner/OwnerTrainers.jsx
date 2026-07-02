import { useApp } from '../../context/AppContext';
import DashboardHeader from '../../components/DashboardHeader';
import '../Dashboard.css';

export default function OwnerTrainers() {
  const { currentUser, trainers, removeTrainerAccount } = useApp();
  const schoolTrainers = trainers.filter(t => t.schoolId === currentUser?.schoolId);

  return (
    <div className="page-wrapper">
      <DashboardHeader role="owner" />
      <div className="dash-page">
        <div className="container">
          <div className="dash-page-header animate-fadeInUp">
            <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>👥 Trainer Accounts</h1>
            <p style={{ color: 'var(--gray-500)' }}>Manage trainer accounts in your school</p>
          </div>

          {schoolTrainers.length > 0 ? (
            <div className="table-wrapper animate-fadeInUp stagger-1">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Avatar</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Specialization</th>
                    <th>Experience</th>
                    <th>Rating</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {schoolTrainers.map(t => (
                    <tr key={t.id}>
                      <td><span style={{ fontSize: '1.5rem' }}>{t.avatar}</span></td>
                      <td><strong>{t.name}</strong></td>
                      <td>{t.email}</td>
                      <td>{t.phone}</td>
                      <td>{t.specialization}</td>
                      <td>{t.experience}</td>
                      <td>⭐ {t.rating}</td>
                      <td><span className={`badge ${t.status === 'active' ? 'badge-success' : 'badge-error'}`}>{t.status}</span></td>
                      <td>
                        <button className="btn btn-danger btn-sm" onClick={() => removeTrainerAccount(t.id)} id={`remove-trainer-${t.id}`}>
                          🗑️ Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="empty-state card animate-fadeInUp stagger-1">
              <div className="empty-state-icon">👥</div>
              <p className="empty-state-title">No trainers yet</p>
              <p className="empty-state-text">Trainers can register and join your school</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
