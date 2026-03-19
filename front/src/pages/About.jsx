const About = () => {
  return (
    <section className="page-section about">
      <div className="global-floaters">
        <div className="circle circle-1"></div>
        <div className="circle circle-2"></div>
        <div className="circle circle-3"></div>
      </div>

      <div className="container">
        <div className="section-header">
          <h1 className="page-title">Why Choose MindShield?</h1>
          <p className="section-subtitle large">
            Everything you need for comprehensive mental wellness in one beautiful app
          </p>
        </div>

        <div className="stuffed-boxes-grid">
          <div className="stuffed-box blue-box hover-lift">
            <div className="box-icon large">🧠</div>
            <h3>AI-Powered Mood Tracking</h3>
            <p>Advanced machine learning analyzes your daily patterns and provides actionable insights</p>
            <div className="box-stats">
              <span>98.7% Accuracy</span>
              <span>7-Day Trends</span>
              <span>Custom Alerts</span>
            </div>
          </div>

          <div className="stuffed-box purple-box hover-lift">
            <div className="box-icon large">🎯</div>
            <h3>Perfect Therapist Match</h3>
            <p>Algorithm matches you with licensed professionals based on needs and preferences</p>
            <div className="box-stats">
              <span>500+ Therapists</span>
              <span>2-Min Match</span>
              <span>Video Sessions</span>
            </div>
          </div>

          <div className="stuffed-box green-box hover-lift">
            <div className="box-icon large">📊</div>
            <h3>Visual Progress Analytics</h3>
            <p>Beautiful interactive charts track your mental health journey over time</p>
            <div className="box-stats">
              <span>Weekly Reports</span>
              <span>Goal Tracking</span>
              <span>Shareable PDFs</span>
            </div>
          </div>

          <div className="stuffed-box orange-box hover-lift">
            <div className="box-icon large">🌙</div>
            <h3>24/7 Crisis Support</h3>
            <p>Immediate professional help available with one-tap emergency access</p>
            <div className="box-stats">
              <span>Live Chat</span>
              <span>Emergency Line</span>
              <span>Crisis Team</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;