import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import DashboardHeader from '../../components/DashboardHeader';
import '../Dashboard.css';

export default function OwnerVehicles() {
  const { currentUser, vehicles, addVehicle, removeVehicle } = useApp();
  const schoolVehicles = vehicles.filter(v => v.schoolId === currentUser?.schoolId);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: '', type: '', number: '' });

  const handleAdd = (e) => {
    e.preventDefault();
    addVehicle({ ...form, schoolId: currentUser.schoolId });
    setShowAdd(false);
    setForm({ name: '', type: '', number: '' });
  };

  return (
    <div className="page-wrapper">
      <DashboardHeader role="owner" />
      <div className="dash-page">
        <div className="container">
          <div className="dash-page-header animate-fadeInUp" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>🚗 Vehicles</h1>
              <p style={{ color: 'var(--gray-500)' }}>Manage your fleet</p>
            </div>
            <button className="btn btn-primary" onClick={() => setShowAdd(true)} id="add-vehicle-btn">
              ➕ Add Vehicle
            </button>
          </div>

          {showAdd && (
            <div className="modal-overlay" onClick={() => setShowAdd(false)}>
              <div className="modal-content" onClick={e => e.stopPropagation()}>
                <h3 className="modal-title">Add New Vehicle</h3>
                <form onSubmit={handleAdd}>
                  <div className="form-group">
                    <label className="form-label">Vehicle Name</label>
                    <input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g., Maruti Swift" required id="vehicle-name" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Type</label>
                    <select className="form-select" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} required id="vehicle-type">
                      <option value="">Select type</option>
                      <option value="Hatchback">Hatchback</option>
                      <option value="Sedan">Sedan</option>
                      <option value="SUV">SUV</option>
                      <option value="Two Wheeler">Two Wheeler</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Registration Number</label>
                    <input className="form-input" value={form.number} onChange={e => setForm({ ...form, number: e.target.value })} placeholder="KA-01-AB-1234" required id="vehicle-number" />
                  </div>
                  <div style={{ display: 'flex', gap: 12 }}>
                    <button type="submit" className="btn btn-primary">Add Vehicle</button>
                    <button type="button" className="btn btn-secondary" onClick={() => setShowAdd(false)}>Cancel</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          <div className="vehicle-grid animate-fadeInUp stagger-1">
            {schoolVehicles.length > 0 ? schoolVehicles.map(v => (
              <div className="vehicle-card" key={v.id}>
                <div className="vehicle-card-image">
                  <img src={v.image} alt={v.name} />
                </div>
                <div className="vehicle-card-body">
                  <h3 className="vehicle-card-name">{v.name}</h3>
                  <p className="vehicle-card-type">{v.type}</p>
                  <span className="vehicle-card-number">{v.number}</span>
                  <div className="vehicle-card-footer">
                    <span className={`badge ${v.status === 'available' ? 'badge-success' : 'badge-warning'}`}>
                      {v.status}
                    </span>
                    <button className="btn btn-danger btn-sm" onClick={() => removeVehicle(v.id)} id={`remove-vehicle-${v.id}`}>
                      🗑️ Remove
                    </button>
                  </div>
                </div>
              </div>
            )) : (
              <div className="empty-state card" style={{ gridColumn: '1 / -1' }}>
                <div className="empty-state-icon">🚗</div>
                <p className="empty-state-title">No vehicles added</p>
                <p className="empty-state-text">Add vehicles to your fleet</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
