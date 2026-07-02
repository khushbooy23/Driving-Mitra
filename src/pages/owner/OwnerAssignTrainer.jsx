import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import DashboardHeader from '../../components/DashboardHeader';
import '../Dashboard.css';

export default function OwnerAssignTrainer() {
  const { currentUser, trainers, trainees, assignTrainer } = useApp();
  const schoolTrainers = trainers.filter(t => t.schoolId === currentUser?.schoolId);
  const schoolTrainees = trainees.filter(t => t.schoolId === currentUser?.schoolId);
  const [selectedTrainee, setSelectedTrainee] = useState('');
  const [selectedTrainer, setSelectedTrainer] = useState('');

  const handleAssign = () => {
    if (!selectedTrainee || !selectedTrainer) return;
    assignTrainer(Number(selectedTrainee), Number(selectedTrainer));
    setSelectedTrainee('');
    setSelectedTrainer('');
  };

  return (
    <div className="page-wrapper">
      <DashboardHeader role="owner" />
      <div className="dash-page">
        <div className="container">
          <div className="dash-page-header animate-fadeInUp">
            <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>👨‍🏫 Assign Trainer</h1>
            <p style={{ color: 'var(--gray-500)' }}>Assign trainers to your students</p>
          </div>

          <div className="card animate-fadeInUp stagger-1" style={{ maxWidth: '600px' }}>
            <h3 style={{ marginBottom: 20 }}>Assign a Trainer to Student</h3>
            <div className="form-group">
              <label className="form-label">Select Student</label>
              <select className="form-select" value={selectedTrainee} onChange={e => setSelectedTrainee(e.target.value)} id="assign-trainee">
                <option value="">Choose student</option>
                {schoolTrainees.map(t => (
                  <option key={t.id} value={t.id}>{t.name} - {t.course} (Current: {t.trainerName || 'None'})</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Select Trainer</label>
              <select className="form-select" value={selectedTrainer} onChange={e => setSelectedTrainer(e.target.value)} id="assign-trainer-select">
                <option value="">Choose trainer</option>
                {schoolTrainers.map(t => (
                  <option key={t.id} value={t.id}>{t.name} - {t.specialization}</option>
                ))}
              </select>
            </div>
            <button className="btn btn-primary" onClick={handleAssign} id="assign-btn">
              ✅ Assign Trainer
            </button>
          </div>

          <div className="card animate-fadeInUp stagger-2" style={{ marginTop: 24 }}>
            <h3 style={{ marginBottom: 16 }}>Current Assignments</h3>
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Course</th>
                    <th>Assigned Trainer</th>
                    <th>Progress</th>
                  </tr>
                </thead>
                <tbody>
                  {schoolTrainees.map(t => (
                    <tr key={t.id}>
                      <td>{t.name}</td>
                      <td>{t.course}</td>
                      <td>{t.trainerName || <span style={{ color: 'var(--error)' }}>Not assigned</span>}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div style={{ flex: 1, height: 8, background: 'var(--gray-200)', borderRadius: 4, overflow: 'hidden' }}>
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
          </div>
        </div>
      </div>
    </div>
  );
}
