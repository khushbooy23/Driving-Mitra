import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import PublicHeader from '../components/PublicHeader';
import Footer from '../components/Footer';
import './Register.css';

export default function RegisterTrainer() {
  const { registerTrainer, schools } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '', email: '', password: '', phone: '',
    experience: '', specialization: '', licenseNo: '', bio: '',
    schoolId: '', schoolName: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'schoolId') {
      const school = schools.find(s => s.id === Number(value));
      setForm({ ...form, schoolId: Number(value), schoolName: school?.name || '' });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    registerTrainer(form);
    navigate('/login');
  };

  return (
    <div className="page-wrapper">
      <PublicHeader />
      <section className="register-section" id="register-trainer-section">
        <div className="container">
          <div className="register-card animate-fadeInUp">
            <div className="register-header">
              <span className="register-icon">🧑‍🏫</span>
              <h1 className="register-title">Register as Trainer</h1>
              <p className="register-desc">Join a driving school and start training students</p>
            </div>
            <form onSubmit={handleSubmit} id="register-trainer-form">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input className="form-input" name="name" value={form.name} onChange={handleChange} placeholder="Enter your name" required id="trainer-name" />
                </div>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input className="form-input" type="email" name="email" value={form.email} onChange={handleChange} placeholder="trainer@email.com" required id="trainer-email" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Password</label>
                  <input className="form-input" type="password" name="password" value={form.password} onChange={handleChange} placeholder="Create password" required id="trainer-password" />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input className="form-input" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" required id="trainer-phone" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Experience</label>
                  <input className="form-input" name="experience" value={form.experience} onChange={handleChange} placeholder="e.g., 5 years" required id="trainer-exp" />
                </div>
                <div className="form-group">
                  <label className="form-label">License No.</label>
                  <input className="form-input" name="licenseNo" value={form.licenseNo} onChange={handleChange} placeholder="DL-XXXX-XXXX" required id="trainer-license" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Specialization</label>
                  <input className="form-input" name="specialization" value={form.specialization} onChange={handleChange} placeholder="Car Training, Two Wheeler" required id="trainer-spec" />
                </div>
                <div className="form-group">
                  <label className="form-label">Select School</label>
                  <select className="form-select" name="schoolId" value={form.schoolId} onChange={handleChange} required id="trainer-school">
                    <option value="">Choose a school</option>
                    {schools.map(s => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Bio</label>
                <textarea className="form-textarea" name="bio" value={form.bio} onChange={handleChange} placeholder="Tell us about yourself..." id="trainer-bio" />
              </div>
              <button type="submit" className="btn btn-primary btn-lg register-submit" id="register-trainer-submit">
                🧑‍🏫 Register as Trainer
              </button>
            </form>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
