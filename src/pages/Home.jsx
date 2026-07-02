import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import PublicHeader from '../components/PublicHeader';
import Footer from '../components/Footer';
import './Home.css';

export default function Home() {
  const { schools } = useApp();

  return (
    <div className="page-wrapper">
      <PublicHeader />

      {/* Hero Section */}
      <section className="hero" id="hero-section">
        <div className="hero-inner container">
          <div className="hero-content animate-fadeInUp">
            <span className="hero-badge">🏆 #1 Driving School Platform in India</span>
            <h1 className="hero-title">
              Master the Art of
              <span className="hero-highlight"> Safe Driving</span>
            </h1>
            <p className="hero-desc">
              Join Driving Mitra and learn from the best trainers across India. 
              Choose from top-rated driving schools, flexible schedules, and 
              professional training programs tailored to your needs.
            </p>
            <div className="hero-actions">
              <Link to="/login" className="btn btn-primary btn-lg" id="hero-enroll-btn">
                🚀 Get Started
              </Link>
              <Link to="/about" className="btn btn-secondary btn-lg" id="hero-learn-btn">
                Learn More
              </Link>
            </div>
            <div className="hero-stats">
              <div className="hero-stat">
                <span className="hero-stat-num">5000+</span>
                <span className="hero-stat-label">Students Trained</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-num">200+</span>
                <span className="hero-stat-label">Expert Trainers</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-num">98%</span>
                <span className="hero-stat-label">Pass Rate</span>
              </div>
            </div>
          </div>
          <div className="hero-image animate-fadeInUp stagger-2">
            <img src="/hero_driving.png" alt="Learn to drive with Driving Mitra" />
            <div className="hero-image-badge">
              <span>⭐ 4.9/5</span>
              <span>Rated by students</span>
            </div>
          </div>
        </div>
        <div className="hero-wave">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L48 54C96 48 192 36 288 36C384 36 480 48 576 54C672 60 768 60 864 54C960 48 1056 36 1152 30C1248 24 1344 24 1392 24L1440 24V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0V60Z" fill="var(--gray-50)"/>
          </svg>
        </div>
      </section>

      {/* Features */}
      <section className="features-section" id="features">
        <div className="container">
          <h2 className="section-title">Why Choose Driving Mitra?</h2>
          <p className="section-subtitle">We provide everything you need to become a confident driver</p>
          <div className="features-grid">
            <div className="feature-card animate-fadeInUp stagger-1">
              <div className="feature-icon">🎓</div>
              <h3>Expert Trainers</h3>
              <p>Learn from certified and experienced trainers who prioritize your safety and skill development.</p>
            </div>
            <div className="feature-card animate-fadeInUp stagger-2">
              <div className="feature-icon">🚗</div>
              <h3>Modern Fleet</h3>
              <p>Practice on well-maintained, modern vehicles equipped with dual controls for your safety.</p>
            </div>
            <div className="feature-card animate-fadeInUp stagger-3">
              <div className="feature-icon">📋</div>
              <h3>Flexible Schedule</h3>
              <p>Choose your preferred time slots and training days that fit your busy lifestyle.</p>
            </div>
            <div className="feature-card animate-fadeInUp stagger-4">
              <div className="feature-icon">📱</div>
              <h3>Track Progress</h3>
              <p>Monitor your learning journey with detailed ride logs and progress reports.</p>
            </div>
            <div className="feature-card animate-fadeInUp stagger-5">
              <div className="feature-icon">💰</div>
              <h3>Affordable Pricing</h3>
              <p>Competitive pricing with flexible payment options. No hidden charges.</p>
            </div>
            <div className="feature-card animate-fadeInUp stagger-5">
              <div className="feature-icon">🏆</div>
              <h3>High Pass Rate</h3>
              <p>98% of our students pass their driving test on the first attempt.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Schools Section */}
      <section className="schools-section" id="schools-section">
        <div className="container">
          <h2 className="section-title">Our Partner Driving Schools</h2>
          <p className="section-subtitle">
            Choose from top-rated driving schools across India and start your driving journey today
          </p>
          <div className="schools-grid">
            {schools.map((school, index) => (
              <div className="school-card animate-fadeInUp" key={school.id} style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="school-card-image">
                  <img src={school.image} alt={school.name} />
                  <div className="school-card-badge">
                    <span>⭐ {school.rating}</span>
                  </div>
                </div>
                <div className="school-card-body">
                  <h3 className="school-card-name">{school.name}</h3>
                  <p className="school-card-location">📍 {school.address}</p>
                  <p className="school-card-desc">{school.description}</p>
                  <div className="school-card-meta">
                    <span className="badge badge-primary">🎓 {school.students} Students</span>
                    <span className="badge badge-success">Est. {school.established}</span>
                  </div>
                  <div className="school-card-courses">
                    {school.courses.map((c, i) => (
                      <span key={i} className="school-course-tag">{c}</span>
                    ))}
                  </div>
                  <div className="school-card-footer">
                    <span className="school-price">{school.priceRange}</span>
                    <Link to="/login" className="btn btn-primary btn-sm" id={`enroll-school-${school.id}`}>
                      Enroll Now →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" id="cta-section">
        <div className="container">
          <div className="cta-card">
            <div className="cta-content">
              <h2>Ready to Start Your Driving Journey?</h2>
              <p>Register as a school owner, trainer, or enroll as a trainee. It's quick and easy!</p>
              <div className="cta-actions">
                <Link to="/register-school" className="btn btn-primary btn-lg">
                  🏫 Register School
                </Link>
                <Link to="/register-trainer" className="btn btn-accent btn-lg">
                  👨‍🏫 Register as Trainer
                </Link>
                <Link to="/login" className="btn btn-secondary btn-lg">
                  🎓 Enroll as Trainee
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
