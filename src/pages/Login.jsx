import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import PublicHeader from '../components/PublicHeader';
import Footer from '../components/Footer';
import './Login.css';

export default function Login() {
  const [role, setRole] = useState('trainee');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useApp();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(email, password, role);
    if (success) {
      navigate(`/${role}`);
    }
  };

  const demoCredentials = {
    owner:   { email: 'owner@school.com', password: 'owner123' },
    trainer: { email: 'vikram@trainer.com', password: 'trainer123' },
    trainee: { email: 'trainee@test.com', password: 'trainee123' }
  };

  const fillDemo = () => {
    setEmail(demoCredentials[role].email);
    setPassword(demoCredentials[role].password);
  };

  return (
    <div className="page-wrapper">
      <PublicHeader />

      <section className="login-section" id="login-section">
        <div className="container">
          <div className="login-wrapper">
            <div className="login-left animate-fadeInUp">
              <h1 className="login-title">Welcome Back!</h1>
              <p className="login-desc">
                Sign in to access your dashboard and manage your driving journey.
              </p>
              <img src="/hero_driving.png" alt="Driving" className="login-image" />
              <div className="login-register-links">
                <p>Don't have an account?</p>
                <div className="login-links-row">
                  <Link to="/register-school" className="btn btn-secondary btn-sm">🏫 Register School</Link>
                  <Link to="/register-trainer" className="btn btn-secondary btn-sm">👨‍🏫 Register Trainer</Link>
                </div>
              </div>
            </div>

            <div className="login-right">
              <div className="login-card animate-fadeInUp stagger-1">
                <h2 className="login-card-title">Sign In</h2>

                <div className="role-tabs" id="role-tabs">
                  <button
                    className={`role-tab ${role === 'owner' ? 'active' : ''}`}
                    onClick={() => setRole('owner')}
                    id="tab-owner"
                  >
                    👨‍💼 Owner
                  </button>
                  <button
                    className={`role-tab ${role === 'trainer' ? 'active' : ''}`}
                    onClick={() => setRole('trainer')}
                    id="tab-trainer"
                  >
                    🧑‍🏫 Trainer
                  </button>
                  <button
                    className={`role-tab ${role === 'trainee' ? 'active' : ''}`}
                    onClick={() => setRole('trainee')}
                    id="tab-trainee"
                  >
                    🎓 Trainee
                  </button>
                </div>

                <form onSubmit={handleSubmit} id="login-form">
                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input className="form-input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email" required id="login-email" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Password</label>
                    <input className="form-input" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" required id="login-password" />
                  </div>
                  <button type="submit" className="btn btn-primary btn-lg login-submit" id="login-submit">
                    🔐 Sign In as {role.charAt(0).toUpperCase() + role.slice(1)}
                  </button>
                </form>

                <button className="demo-btn" onClick={fillDemo} id="demo-fill-btn">
                  🎮 Fill Demo Credentials
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
