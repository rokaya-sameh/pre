const Portfolio = () => {
  const testimonials = [
    {
      avatar: '👩‍💼',
      name: 'Sarah Johnson',
      role: 'Marketing Manager',
      quote: 'MindShield literally saved my life during burnout. The therapist matching is incredible.',
      rating: 5
    },
    {
      avatar: '👨‍💻',
      name: 'Mike Chen',
      role: 'Software Engineer',
      quote: 'AI mood tracking is scary accurate. My anxiety patterns are now crystal clear.',
      rating: 5
    },
    {
      avatar: '🎓',
      name: 'Emily Davis',
      role: 'College Student',
      quote: 'Affordable, effective, and beautiful. Best mental health investment ever.',
      rating: 5
    }
  ];

  const plans = [
    { name: 'Starter', price: 9, popular: false, features: ['Mood Tracking', 'Basic Journal', 'Weekly Reports'] },
    { name: 'Pro', price: 29, popular: true, features: ['Therapist Matching', 'AI Insights', 'Unlimited Sessions', 'Priority Support'] },
    { name: 'Family', price: 49, popular: false, features: ['Everything in Pro', '3 Family Members', 'Shared Analytics', 'Group Sessions'] }
  ];

  return (
    <section className="page-section portfolio">
      <div className="global-floaters">
        <div className="circle circle-1"></div>
        <div className="circle circle-2"></div>
        <div className="circle circle-3"></div>
      </div>

      <div className="container">
        {/* Testimonials */}
        <div className="testimonials-section">
          <div className="section-header">
            <h2 className="page-title">Real Stories</h2>
            <p>Hear from our community</p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card stuffed-box white-glass">
                <div className="testimonial-header">
                  <div className="avatar">{testimonial.avatar}</div>
                  <div>
                    <div className="stars">{'★'.repeat(testimonial.rating)}</div>
                    <h4>{testimonial.name}</h4>
                    <span className="role">{testimonial.role}</span>
                  </div>
                </div>
                <p className="testimonial-quote">"{testimonial.quote}"</p>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing */}
        <div className="pricing-section">
          <div className="section-header">
            <h2 className="page-title">Simple Pricing</h2>
            <p>Choose the perfect plan for your needs</p>
          </div>
          <div className="pricing-grid">
            {plans.map((plan, index) => (
              <div key={index} className={`pricing-card stuffed-box ${plan.popular ? 'popular' : ''}`}>
                {plan.popular && <div className="popular-badge">Most Popular</div>}
                <h3>{plan.name}</h3>
                <div className="price-large">${plan.price}<span>/mo</span></div>
                <ul>
                  {plan.features.map((feature, i) => (
                    <li key={i}><ion-icon name="checkmark-circle"></ion-icon> {feature}</li>
                  ))}
                </ul>
                <button className="btn-primary full-width">Get Started</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;