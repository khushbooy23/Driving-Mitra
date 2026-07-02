import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import DashboardHeader from '../../components/DashboardHeader';
import '../Dashboard.css';

export default function OwnerEditProfile() {
  const { currentUser, updateProfile } = useApp();
  const [form, setForm] = useState({
    name: currentUser?.name || '',
    phone: currentUser?.phone || '',
    email: currentUser?.email || ''
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile('owner', currentUser.id, form);
  };

  return (
    <div className="page-wrapper">
      <DashboardHeader role="owner" />
      <div className="dash-page">
        <div className="container">
          <div className="dash-page-header animate-fadeInUp">
            <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>✏️ Edit Profile</h1>
            <p style={{ color: 'var(--gray-500)' }}>Update your personal information</p>
          </div>
          <div className="edit-profile-form animate-fadeInUp stagger-1">
            <form onSubmit={handleSubmit} id="owner-edit-profile-form">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input className="form-input" name="name" value={form.name} onChange={handleChange} required id="edit-name" />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input className="form-input" type="email" name="email" value={form.email} onChange={handleChange} required id="edit-email" />
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input className="form-input" name="phone" value={form.phone} onChange={handleChange} required id="edit-phone" />
              </div>
              <button type="submit" className="btn btn-primary" id="save-profile">💾 Save Changes</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
