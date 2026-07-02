import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import PublicHeader from '../components/PublicHeader';
import Footer from '../components/Footer';
import './Register.css';

export default function Enroll() {
  const { enrollTrainee, schools, trainers } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const preSchool = searchParams.get('school') || '';
  const [form, setForm] = useState({
    name: '', email: '', password: '', phone: '', course: '',
    schoolId: preSchool ? Number(preSchool) : '', schoolName: '',
    trainerId: '', trainerName: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'schoolId') {
      const school = schools.find(s => s.id === Number(value));
      setForm({ ...form, schoolId: Number(value), schoolName: school?.name || '', trainerId: '', trainerName: '' });
    } else if (name === 'trainerId') {
      const trainer = trainers.find(t => t.id === Number(value));
      setForm({ ...form, trainerId: Number(value), trainerName: trainer?.name || '' });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    enrollTrainee(form);
    navigate('/login');
  };

  const schoolTrainers = trainers.filter(t => t.schoolId === form.schoolId);

  return (
    <div className="page-wrapper">
      <PublicHeader />
      <section className="register-section" id="enroll-section">
        <div className="container">
          <div className="register-card animate-fadeInUp">
            <div className="register-header">
              <span className="register-icon">🎓</span>
              <h1 className="register-title">Enroll as Trainee</h1>
              <p className="register-desc">Choose a school and start your driving journey today</p>
            </div>
            <form onSubmit={handleSubmit} id="enroll-form">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input className="form-input" name="name" value={form.name} onChange={handleChange} placeholder="Your name" required id="enroll-name" />
                </div>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input className="form-input" type="email" name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" required id="enroll-email" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Password</label>
                  <input className="form-input" type="password" name="password" value={form.password} onChange={handleChange} placeholder="Create password" required id="enroll-password" />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input className="form-input" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" required id="enroll-phone" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Select School</label>
                  <select className="form-select" name="schoolId" value={form.schoolId} onChange={handleChange} required id="enroll-school">
                    <option value="">Choose a school</option>
                    {schools.map(s => (
                      <option key={s.id} value={s.id}>{s.name} - {s.city}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Course</label>
                  <select className="form-select" name="course" value={form.course} onChange={handleChange} required id="enroll-course">
                    <option value="">Choose course</option>
                    <option value="Car Training">Car Training</option>
                    <option value="Two Wheeler">Two Wheeler</option>
                    <option value="Commercial Vehicle">Commercial Vehicle</option>
                    <option value="Highway Driving">Highway Driving</option>
                    <option value="Automatic Car">Automatic Car</option>
                  </select>
                </div>
              </div>
              {schoolTrainers.length > 0 && (
                <div className="form-group">
                  <label className="form-label">Preferred Trainer (Optional)</label>
                  <select className="form-select" name="trainerId" value={form.trainerId} onChange={handleChange} id="enroll-trainer">
                    <option value="">Auto-assign trainer</option>
                    {schoolTrainers.map(t => (
                      <option key={t.id} value={t.id}>{t.name} - {t.specialization}</option>
                    ))}
                  </select>
                </div>
              )}
              <button type="submit" className="btn btn-primary btn-lg register-submit" id="enroll-submit">
                🎓 Enroll Now
              </button>
            </form>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
