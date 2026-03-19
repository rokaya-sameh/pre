import { useState, useEffect } from 'react';
import Header from '../components/Header';

const Home = () => {
  const [scrollY, setScrollY] = useState(0);
  const [activeTab, setActiveTab] = useState('features');

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // NEW STUFFED CONTENT
  const megaFeatures = [
    { icon: '💊', title: 'Medication Tracker', desc: 'Smart reminders & side effect logging', stats: ['Dosage Alerts', 'Refill Reminders', 'Pharmacy Sync'] },
    { icon: '🧘', title: 'Guided Meditations', desc: '400+ sessions for every mood', stats: ['Sleep Stories', 'Stress Relief', 'Focus Sessions'] },
    { icon: '🎵', title: 'Calming Playlists', desc: 'Curated music for anxiety relief', stats: ['100+ Playlists', 'Offline Mode', 'Mood-Based'] },
    { icon: '📚', title: 'Wellness Library', desc: 'Articles by mental health experts', stats: ['Daily Reads', 'Expert Verified', 'Bookmarking'] }
  ];

  const quickStats = [
    { num: '10K+', label: 'Active Users' },
    { num: '500+', label: 'Therapists' },
    { num: '400+', label: 'Meditations' },
    { num: '98%', label: 'Success Rate' }
  ];

  const microTestimonials = [
    { quote: '“Life changing”', author: 'Sarah J.' },
    { quote: '“AI is amazing”', author: 'Mike C.' },
    { quote: '“5 stars!”', author: 'Emily D.' }
  ];

  return (
    <div className="app">
      <Header />
      
      <section className="page-section home">
      {/* KEEP ORIGINAL FLOATING BG */}
      <div className="floating-bg" style={{ transform: `translateY(${scrollY * 0.5}px)` }}>
        <div className="floating-circle blue"></div>
        <div className="floating-circle purple"></div>
        <div className="floating-circle green"></div>
        <div className="floating-circle pink"></div>
      </div>

      {/* KEEP ORIGINAL HERO */}
      <div className="hero-grid">
        <div className="hero-content">
          <div className="badge">Mental Health Platform</div>
          <h1 className="hero-title">
            MindShield
            <span className="gradient-text"> Your Mental Wellness</span>
          </h1>
          <p className="hero-subtitle">
            Comprehensive mental health platform connecting you with licensed 
            therapists, personalized wellness plans, and 24/7 crisis support.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary btn-large">Get Started Free</button>
            <button className="btn-secondary btn-large">Watch Demo</button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="phone-float" style={{ transform: `translateY(${Math.sin(scrollY * 0.001) * 10}px)` }}>
            <div className="phone-mockup">
              <div className="phone-screen">
                <div className="app-content">
                  <div className="mood-chart"></div>
                  <div className="therapy-chat">Hi Sarah, how are you feeling today?</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* KEEP ORIGINAL STATS FLOAT */}
      <div className="stats-float" style={{ transform: `translateX(${Math.sin(scrollY * 0.0005) * 20}px)` }}>
        {quickStats.map((stat, i) => (
          <div key={i} className="stat-card">
            <div className="stat-number">{stat.num}</div>
            <div>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* KEEP ORIGINAL FEATURES */}
      <div className="features-section">
        <div className="container">
          <div className="section-header stuffed">
            <h2 className="stuffed-title">Packed with Features</h2>
            <p>Everything you need in one app</p>
          </div>
          <div className="stuffed-boxes-grid">
            {/* ORIGINAL 4 BOXES */}
            <div className="stuffed-box blue-box">
              <div className="box-icon">🧠</div>
              <h3>AI Mood Tracker</h3>
              <p>Advanced AI analyzes patterns and suggests coping strategies</p>
              <div className="box-stats">
                <span>98% Accuracy</span>
                <span>Daily Insights</span>
              </div>
            </div>
            <div className="stuffed-box purple-box">
              <div className="box-icon">🎯</div>
              <h3>Therapist Match</h3>
              <p>Perfect match in under 2 minutes</p>
              <div className="box-stats">
                <span>500+ Therapists</span>
                <span>24/7 Available</span>
              </div>
            </div>
            <div className="stuffed-box green-box">
              <div className="box-icon">📊</div>
              <h3>Progress Analytics</h3>
              <p>Beautiful charts showing your mental health journey</p>
              <div className="box-stats">
                <span>Weekly Reports</span>
                <span>Goal Tracking</span>
              </div>
            </div>
            <div className="stuffed-box orange-box">
              <div className="box-icon">🌙</div>
              <h3>Crisis Support</h3>
              <p>Immediate help with one tap</p>
              <div className="box-stats">
                <span>Emergency Line</span>
                <span>Live Chat</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* NEW SECTION 1: Mega Features */}
      <div className="mega-features-section">
        <div className="container">
          <div className="section-header mega">
            <h2>Even More Power Features</h2>
            <p>Complete wellness toolkit</p>
          </div>
          <div className="mega-grid">
            {megaFeatures.map((feature, index) => (
              <div key={index} className={`mega-box ${['pink', 'emerald', 'cyan', 'yellow'][index % 4]}-box`}>
                <div className="mega-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
                <div className="mega-stats">
                  {feature.stats.map((stat, i) => <span key={i}>{stat}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* NEW SECTION 2: Quick Testimonials */}
      <div className="quick-testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2>What Users Say</h2>
          </div>
          <div className="testimonials-quick-grid">
            {microTestimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-quick stuffed-box white-glass">
                <p>"{testimonial.quote}"</p>
                <div className="author-quick">— {testimonial.author}</div>
                <div className="stars-quick">★★★★★</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* NEW SECTION 3: Tabbed Preview */}
      <div className="tab-preview-section">
        <div className="container">
          <div className="tab-header-compact">
            <button className={`tab-btn-small ${activeTab === 'therapy' ? 'active' : ''}`} onClick={() => setActiveTab('therapy')}>
              Therapy
            </button>
            <button className={`tab-btn-small ${activeTab === 'meditation' ? 'active' : ''}`} onClick={() => setActiveTab('meditation')}>
              Meditation
            </button>
            <button className={`tab-btn-small ${activeTab === 'analytics' ? 'active' : ''}`} onClick={() => setActiveTab('analytics')}>
              Analytics
            </button>
          </div>
          
          <div className="tab-preview-content">
            {activeTab === 'therapy' && (
              <div className="preview-card therapy-preview stuffed-box blue-glass">
                <div className="preview-header">
                  <ion-icon name="videocam"></ion-icon>
                  <h3>Live Therapy</h3>
                </div>
                <p>Connect instantly with licensed therapists</p>
                <div className="preview-stats">
                  <span>500+ Therapists</span>
                  <span>24/7 Available</span>
                </div>
              </div>
            )}
            {activeTab === 'meditation' && (
              <div className="preview-card meditation-preview stuffed-box purple-glass">
                <div className="preview-header">
                  <ion-icon name="headset"></ion-icon>
                  <h3>Guided Sessions</h3>
                </div>
                <p>400+ meditations for every mood and moment</p>
                <div className="preview-stats">
                  <span>15-60 Min</span>
                  <span>Offline Play</span>
                </div>
              </div>
            )}
            {activeTab === 'analytics' && (
              <div className="preview-card analytics-preview stuffed-box green-glass">
                <div className="preview-header">
                  <ion-icon name="bar-chart"></ion-icon>
                  <h3>Progress Tracking</h3>
                </div>
                <p>Beautiful charts show your improvement</p>
                <div className="preview-stats">
                  <span>Weekly Trends</span>
                  <span>Export Data</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* NEW FINAL CTA */}
      <div className="mega-cta-section">
        <div className="container">
          <div className="cta-mega stuffed-box hero-gradient">
            <h2>Ready to Transform Your Life?</h2>
            <p>Join 10,000+ people on their mental health journey</p>
            <div className="cta-buttons-mega">
              <button className="btn-primary btn-hero">Start Free Trial</button>
              <button className="btn-secondary btn-hero">Live Demo</button>
            </div>
            <div className="trust-mega">
              <span>🔒 HIPAA Compliant</span>
              <span>🛡️ Military-Grade Encryption</span>
              <span>📱 iOS & Android Apps</span>
              <span>💳 No Credit Card Required</span>
            </div>
          </div>
        </div>
      </div>
    </section>
    </div>
  );
};

export default Home;