import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import DashboardHeader from '../../components/DashboardHeader';
import '../Dashboard.css';

export default function TrainerRideLog() {
  const { currentUser, rides, addRide, trainees, vehicles } = useApp();
  const myRides = rides.filter(r => r.trainerId === currentUser?.id);
  const myTrainees = trainees.filter(t => t.trainerId === currentUser?.id);
  const schoolVehicles = vehicles.filter(v => v.schoolId === currentUser?.schoolId);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    traineeId: '', date: '', time: '', duration: '', route: '', vehicleId: '', notes: ''
  });

  const handleAdd = (e) => {
    e.preventDefault();
    const trainee = trainees.find(t => t.id === Number(form.traineeId));
    const vehicle = vehicles.find(v => v.id === Number(form.vehicleId));
    addRide({
      ...form,
      traineeId: Number(form.traineeId),
      traineeName: trainee?.name,
      trainerId: currentUser.id,
      trainerName: currentUser.name,
      schoolId: currentUser.schoolId,
      vehicleId: Number(form.vehicleId),
      vehicleName: vehicle?.name,
      status: 'scheduled'
    });
    setShowAdd(false);
    setForm({ traineeId: '', date: '', time: '', duration: '', route: '', vehicleId: '', notes: '' });
  };

  return (
    <div className="page-wrapper">
      <DashboardHeader role="trainer" />
      <div className="dash-page">
        <div className="container">
          <div className="dash-page-header animate-fadeInUp" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>📋 Ride Log</h1>
              <p style={{ color: 'var(--gray-500)' }}>Manage and log training rides</p>
            </div>
            <button className="btn btn-primary" onClick={() => setShowAdd(true)} id="add-ride-btn">
              ➕ New Ride
            </button>
          </div>

          {showAdd && (
            <div className="modal-overlay" onClick={() => setShowAdd(false)}>
              <div className="modal-content" onClick={e => e.stopPropagation()}>
                <h3 className="modal-title">Schedule New Ride</h3>
                <form onSubmit={handleAdd}>
                  <div className="form-group">
                    <label className="form-label">Student</label>
                    <select className="form-select" value={form.traineeId} onChange={e => setForm({ ...form, traineeId: e.target.value })} required>
                      <option value="">Select student</option>
                      {myTrainees.map(t => (
                        <option key={t.id} value={t.id}>{t.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Date</label>
                    <input className="form-input" type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Time</label>
                    <input className="form-input" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} placeholder="e.g., 10:00 AM" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Duration</label>
                    <input className="form-input" value={form.duration} onChange={e => setForm({ ...form, duration: e.target.value })} placeholder="e.g., 1 hour" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Route</label>
                    <input className="form-input" value={form.route} onChange={e => setForm({ ...form, route: e.target.value })} placeholder="e.g., City Center Loop" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Vehicle</label>
                    <select className="form-select" value={form.vehicleId} onChange={e => setForm({ ...form, vehicleId: e.target.value })} required>
                      <option value="">Select vehicle</option>
                      {schoolVehicles.map(v => (
                        <option key={v.id} value={v.id}>{v.name} ({v.number})</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Notes</label>
                    <textarea className="form-textarea" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Optional notes..." />
                  </div>
                  <div style={{ display: 'flex', gap: 12 }}>
                    <button type="submit" className="btn btn-primary">Schedule Ride</button>
                    <button type="button" className="btn btn-secondary" onClick={() => setShowAdd(false)}>Cancel</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {myRides.length > 0 ? (
            <div className="table-wrapper animate-fadeInUp stagger-1">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Student</th>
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
                  {myRides.map(r => (
                    <tr key={r.id}>
                      <td>#{r.id}</td>
                      <td>{r.traineeName}</td>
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
              <div className="empty-state-icon">📋</div>
              <p className="empty-state-title">No rides logged</p>
              <p className="empty-state-text">Schedule rides with your students</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
