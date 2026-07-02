import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import PublicHeader from '../components/PublicHeader';
import Footer from '../components/Footer';
import './Register.css';

export default function RegisterSchool() {
  const { registerSchool } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '', ownerName: '', ownerEmail: '', ownerPassword: '', ownerPhone: '',
    address: '', city: '', description: '', priceRange: '', courses: ''
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    registerSchool({
      ...form,
      courses: form.courses.split(',').map(c => c.trim()).filter(Boolean)
    });
    navigate('/login');
  };

  return (
    <div className="page-wrapper">
      <PublicHeader />
      <section className="register-section" id="register-school-section">
        <div className="container">
          <div className="register-card animate-fadeInUp">
            <div className="register-header">
              <span className="register-icon">🏫</span>
              <h1 className="register-title">Register Your Driving School</h1>
              <p className="register-desc">Join the Driving Mitra network and reach thousands of students</p>
            </div>
            <form onSubmit={handleSubmit} id="register-school-form">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">School Name</label>
                  <input className="form-input" name="name" value={form.name} onChange={handleChange} placeholder="Enter school name" required id="school-name" />
                </div>
                <div className="form-group">
                  <label className="form-label">Owner Name</label>
                  <input className="form-input" name="ownerName" value={form.ownerName} onChange={handleChange} placeholder="Enter owner name" required id="owner-name" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Owner Email</label>
                  <input className="form-input" type="email" name="ownerEmail" value={form.ownerEmail} onChange={handleChange} placeholder="owner@email.com" required id="owner-email" />
                </div>
                <div className="form-group">
                  <label className="form-label">Password</label>
                  <input className="form-input" type="password" name="ownerPassword" value={form.ownerPassword} onChange={handleChange} placeholder="Create password" required id="owner-password" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input className="form-input" name="ownerPhone" value={form.ownerPhone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" required id="owner-phone" />
                </div>
                <div className="form-group">
                  <label className="form-label">City</label>
                  <input className="form-input" name="city" value={form.city} onChange={handleChange} placeholder="City name" required id="school-city" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Full Address</label>
                <input className="form-input" name="address" value={form.address} onChange={handleChange} placeholder="Complete address" required id="school-address" />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-textarea" name="description" value={form.description} onChange={handleChange} placeholder="Tell us about your school..." required id="school-desc" />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Price Range</label>
                  <input className="form-input" name="priceRange" value={form.priceRange} onChange={handleChange} placeholder="₹5,000 - ₹12,000" required id="school-price" />
                </div>
                <div className="form-group">
                  <label className="form-label">Courses (comma-separated)</label>
                  <input className="form-input" name="courses" value={form.courses} onChange={handleChange} placeholder="Car Training, Two Wheeler" required id="school-courses" />
                </div>
              </div>
              <button type="submit" className="btn btn-primary btn-lg register-submit" id="register-school-submit">
                🏫 Register School
              </button>
            </form>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
