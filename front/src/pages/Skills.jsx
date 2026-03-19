const Skills = () => {
  const steps = [
    {
      number: '01',
      icon: '✨',
      title: 'Daily Check-in',
      description: 'Log mood, journal thoughts, get AI insights instantly',
      color: '#3b82f6'
    },
    {
      number: '02',
      icon: '🔗',
      title: 'Therapist Match',
      description: 'AI-powered matching with licensed professionals',
      color: '#8b5cf6'
    },
    {
      number: '03',
      icon: '📈',
      title: 'Personalized Plan',
      description: 'Custom wellness roadmap with daily exercises',
      color: '#10b981'
    },
    {
      number: '04',
      icon: '🏆',
      title: 'Track & Improve',
      description: 'Monitor progress with beautiful analytics dashboard',
      color: '#f59e0b'
    }
  ];

  return (
    <section className="page-section skills">
      <div className="global-floaters">
        <div className="circle circle-1"></div>
        <div className="circle circle-2"></div>
        <div className="circle circle-3"></div>
      </div>

      <div className="container">
        <div className="section-header">
          <h1 className="page-title">How It Works</h1>
          <p className="section-subtitle large">4 simple steps to transform your mental health</p>
        </div>

        <div className="timeline-container">
          <div className="timeline">
            {steps.map((step, index) => (
              <div key={index} className="timeline-item" style={{ '--step-color': step.color }}>
                <div className="timeline-number">{step.number}</div>
                <div className="timeline-content stuffed-box">
                  <div className="box-icon timeline-icon">{step.icon}</div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;