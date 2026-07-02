import PublicHeader from '../components/PublicHeader';
import Footer from '../components/Footer';
import './About.css';

export default function About() {
  return (
    <div className="page-wrapper">
      <PublicHeader />

      <section className="about-hero" id="about-hero">
        <div className="container">
          <h1 className="about-hero-title animate-fadeInUp">About Driving Mitra</h1>
          <p className="about-hero-desc animate-fadeInUp stagger-1">
            India's most trusted driving school management platform, connecting learners with professional trainers since 2008.
          </p>
        </div>
      </section>

      <section className="about-content" id="about-content">
        <div className="container">
          <div className="about-grid">
            <div className="about-card animate-fadeInUp stagger-1">
              <div className="about-card-icon">🎯</div>
              <h3>Our Mission</h3>
              <p>To make quality driving education accessible and affordable for everyone. We believe every person deserves the freedom and safety that comes with skilled driving.</p>
            </div>
            <div className="about-card animate-fadeInUp stagger-2">
              <div className="about-card-icon">👁️</div>
              <h3>Our Vision</h3>
              <p>To create a world where every driver on the road is well-trained, confident, and committed to road safety. We aim to reduce accidents through better education.</p>
            </div>
            <div className="about-card animate-fadeInUp stagger-3">
              <div className="about-card-icon">💎</div>
              <h3>Our Values</h3>
              <p>Safety first, excellence in training, transparency in pricing, and genuine care for every student's progress and well-being on the road.</p>
            </div>
          </div>

          <div className="about-story">
            <div className="about-story-content animate-fadeInUp">
              <h2>Our Story</h2>
              <p>
                Driving Mitra was founded with a simple belief: learning to drive should be a positive, 
                empowering experience. We started as a single driving school in Bangalore and have grown 
                into a nationwide platform connecting thousands of students with professional trainers.
              </p>
              <p>
                Our platform allows driving schools to register and manage their operations efficiently, 
                trainers to showcase their expertise, and students to find the perfect match for their 
                learning needs. With real-time ride tracking, progress monitoring, and seamless 
                communication tools, we've revolutionized how India learns to drive.
              </p>
            </div>
            <div className="about-story-image animate-fadeInUp stagger-2">
              <img src="/hero_driving.png" alt="Driving training" />
            </div>
          </div>

          <div className="about-counters">
            <div className="about-counter animate-fadeInUp stagger-1">
              <span className="counter-num">500+</span>
              <span className="counter-label">Partner Schools</span>
            </div>
            <div className="about-counter animate-fadeInUp stagger-2">
              <span className="counter-num">2000+</span>
              <span className="counter-label">Expert Trainers</span>
            </div>
            <div className="about-counter animate-fadeInUp stagger-3">
              <span className="counter-num">50,000+</span>
              <span className="counter-label">Students Trained</span>
            </div>
            <div className="about-counter animate-fadeInUp stagger-4">
              <span className="counter-num">25+</span>
              <span className="counter-label">Cities</span>
            </div>
          </div>

          <div className="about-team">
            <h2 className="section-title">How It Works</h2>
            <p className="section-subtitle">Simple steps to start your driving journey</p>
            <div className="steps-grid">
              <div className="step-card animate-fadeInUp stagger-1">
                <div className="step-num">01</div>
                <h3>Choose a School</h3>
                <p>Browse our partner driving schools and find the one that suits your location and budget.</p>
              </div>
              <div className="step-card animate-fadeInUp stagger-2">
                <div className="step-num">02</div>
                <h3>Enroll & Get Assigned</h3>
                <p>Sign up and get assigned to an expert trainer who matches your learning preferences.</p>
              </div>
              <div className="step-card animate-fadeInUp stagger-3">
                <div className="step-num">03</div>
                <h3>Learn & Practice</h3>
                <p>Take scheduled rides, practice with your trainer, and track your progress.</p>
              </div>
              <div className="step-card animate-fadeInUp stagger-4">
                <div className="step-num">04</div>
                <h3>Get Licensed!</h3>
                <p>Pass your driving test with confidence and get your driving license.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
