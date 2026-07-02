import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import DashboardHeader from '../../components/DashboardHeader';
import '../Dashboard.css';

export default function TrainerEditProfile() {
  const { currentUser, updateProfile } = useApp();
  const [form, setForm] = useState({
    name: currentUser?.name || '',
    phone: currentUser?.phone || '',
    email: currentUser?.email || '',
    experience: currentUser?.experience || '',
    specialization: currentUser?.specialization || '',
    bio: currentUser?.bio || ''
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile('trainer', currentUser.id, form);
  };

  return (
    <div className="page-wrapper">
      <DashboardHeader role="trainer" />
      <div className="dash-page">
        <div className="container">
          <div className="dash-page-header animate-fadeInUp">
            <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>✏️ Edit Profile</h1>
            <p style={{ color: 'var(--gray-500)' }}>Update your trainer profile</p>
          </div>
          <div className="edit-profile-form animate-fadeInUp stagger-1">
            <form onSubmit={handleSubmit} id="trainer-edit-profile-form">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input className="form-input" name="name" value={form.name} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input className="form-input" type="email" name="email" value={form.email} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input className="form-input" name="phone" value={form.phone} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">Experience</label>
                <input className="form-input" name="experience" value={form.experience} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label">Specialization</label>
                <input className="form-input" name="specialization" value={form.specialization} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label">Bio</label>
                <textarea className="form-textarea" name="bio" value={form.bio} onChange={handleChange} />
              </div>
              <button type="submit" className="btn btn-primary">💾 Save Changes</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
