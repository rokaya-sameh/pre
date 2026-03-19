import { useState } from 'react';
import api from '../services/Api';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitStatus, setSubmitStatus] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeContact, setActiveContact] = useState('chat');

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setSubmitStatus('');

    try {
      const result = await api.submitContact(formData);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsLoading(false);
    }
  };

  const contactMethods = [
    {
      id: 'chat',
      icon: '💬',
      title: 'Live Chat',
      desc: 'Instant help from support team',
      stats: ['Response < 2 min', '24/7 Available', 'No Wait Time']
    },
    {
      id: 'phone',
      icon: '📞',
      title: 'Phone Support',
      desc: 'Call our care team anytime',
      stats: ['+1 (555) 123-4567', 'Mon-Fri 9AM-9PM', 'Free Call']
    },
    {
      id: 'email',
      icon: '✉️',
      title: 'Email Support',
      desc: 'Detailed help for complex issues',
      stats: ['support@mindshield.com', 'Response < 24h', 'Technical Help']
    },
    {
      id: 'therapy',
      icon: '🎯',
      title: 'Book Therapy',
      desc: 'Schedule with licensed therapist',
      stats: ['500+ Therapists', 'Video Sessions', 'First Free']
    }
  ];

  const faqItems = [
    { q: 'Is my data secure?', a: 'Yes! HIPAA compliant with military-grade encryption.' },
    { q: 'Do I need a credit card?', a: 'No credit card required for free trial.' },
    { q: 'Available on mobile?', a: 'iOS & Android apps with full offline support.' },
    { q: 'Cancel anytime?', a: '100% no-questions-asked cancellation policy.' },
    { q: 'Emergency help?', a: '24/7 crisis support with one-tap access.' }
  ];
  fetch("http://127.0.0.1:8000/api/contact/", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    name: "Rokaya",
    email: "rokaya@example.com",
    subject: "Hello",
    message: "This is a test message."
  })
})
.then(res => res.json())
.then(data => {
  console.log("Response from API:", data);  // هتشوفي الرد
})
.catch(err => console.error("Fetch error:", err));

  return (
    <section className="page-section contact ultra-defined">
      {/* Enhanced Floating */}
      <div className="global-floaters">
        <div className="circle circle-1"></div>
        <div className="circle circle-2"></div>
        <div className="circle circle-3"></div>
      </div>

      <div className="container">
        {/* Hero Contact */}
        <div className="contact-hero">
          <div className="contact-hero-content">
            <div className="badge-stack">
              <span className="badge primary">We're Here For You</span>
              <span className="badge secondary">24/7 Support</span>
            </div>
            <h1 className="contact-title">
              Need Help? <span className="gradient-text">Get In Touch</span>
            </h1>
            <p className="contact-subtitle">
              Multiple ways to reach us - live chat, phone, email, or book therapy instantly.
              Average response time: 90 seconds.
            </p>
          </div>
          <div className="contact-visual">
            <div className="support-dashboard-mockup">
              <div className="chat-window">
                <div className="chat-bubble agent">Hi! How can I help? 👋</div>
                <div className="chat-bubble user">I need therapy session</div>
                <div className="chat-typing">TherapistBot is typing...</div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Methods - Stuffed Grid */}
        <div className="contact-methods-section">
          <div className="section-header">
            <h2>Choose Your Way</h2>
            <p>Multiple support channels - pick what works for you</p>
          </div>
          <div className="contact-methods-grid">
            {contactMethods.map((method) => (
              <div 
                key={method.id}
                className={`contact-method stuffed-box ${method.id}-box ${activeContact === method.id ? 'active' : ''}`}
                onClick={() => setActiveContact(method.id)}
              >
                <div className="method-icon large">{method.icon}</div>
                <h3>{method.title}</h3>
                <p>{method.desc}</p>
                <div className="method-stats">
                  {method.stats.map((stat, i) => <span key={i}>{stat}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Info Cards */}
        <div className="contact-info-section">
          <div className="info-grid">
            <div className="info-card stuffed-box blue-glass">
              <ion-icon name="mail-outline" className="info-icon"></ion-icon>
              <h3>Email Support</h3>
              <p>support@mindshield.com</p>
              <p className="info-detail">Response within 24 hours</p>
              <button className="btn-secondary small">Send Email</button>
            </div>
            <div className="info-card stuffed-box green-glass">
              <ion-icon name="call-outline" className="info-icon"></ion-icon>
              <h3>Phone Support</h3>
              <p>+1 (555) 123-4567</p>
              <p className="info-detail">Mon-Fri 9AM-9PM EST</p>
              <a href="tel:+15551234567" className="btn-primary small">Call Now</a>
            </div>
            <div className="info-card stuffed-box purple-glass">
              <ion-icon name="location-outline" className="info-icon"></ion-icon>
              <h3>Business Address</h3>
              <p>123 Wellness St.<br/>San Francisco, CA 94105</p>
              <p className="info-detail">By appointment only</p>
            </div>
            <div className="info-card stuffed-box orange-glass">
              <ion-icon name="time-outline" className="info-icon"></ion-icon>
              <h3>Support Hours</h3>
              <p>24/7 Live Chat<br/>Mon-Fri Phone</p>
              <p className="info-detail">Response time: 90 seconds avg</p>
            </div>
          </div>
        </div>

        {/* Contact Form - Complete Form */}
        <div className="contact-form-section">
          <div className="section-header">
            <h2>Send Us a Message</h2>
            <p>All messages are encrypted and HIPAA compliant</p>
          </div>
          
          <form onSubmit={handleSubmit} className="contact-form stuffed-box white-glass">
            {/* Submit Status */}
            <div className={`form-submit-status ${submitStatus}`}>
              {submitStatus === 'success' && '✅ Message sent! Reply within 24h.'}
              {submitStatus === 'error' && '❌ Something went wrong. Try again.'}
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  disabled={isLoading}
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  disabled={isLoading}
                />
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  disabled={isLoading}
                />
              </div>
              <div className="form-group full-width">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  disabled={isLoading}
                  placeholder="Tell us how we can help you..."
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="btn-primary form-submit"
              disabled={isLoading}
            >
              {isLoading ? 'Sending...' : 'Send Secure Message'}
            </button>
          </form>
        </div>

        {/* FAQ Section */}
        <div className="faq-section">
          <div className="section-header">
            <h2>Frequently Asked Questions</h2>
            <p>Common questions from our users</p>
          </div>
          <div className="faq-grid">
            {faqItems.map((faq, index) => (
              <div key={index} className="faq-item stuffed-box white-glass">
                <div className="faq-question">
                  {faq.q}
                  <ion-icon name="chevron-down"></ion-icon>
                </div>
                <div className="faq-answer">
                  {faq.a}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Partners/Support */}
        <div className="partners-section">
          <div className="container">
            <div className="partners-grid">
              <div className="partner-card">
                <h3>Trusted By</h3>
                <div className="partner-logos">
                  <div className="logo-placeholder">APA</div>
                  <div className="logo-placeholder">WHO</div>
                  <div className="logo-placeholder">NIH</div>
                  <div className="logo-placeholder">HIPAA</div>
                </div>
              </div>
              <div className="support-matrix">
                <h3>Support Coverage</h3>
                <table>
                  <thead>
                    <tr>
                      <th>Channel</th>
                      <th>Response Time</th>
                      <th>Availability</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>Live Chat</td><td>90 seconds</td><td>24/7</td></tr>
                    <tr><td>Phone</td><td>2 minutes</td><td>Mon-Fri</td></tr>
                    <tr><td>Email</td><td>24 hours</td><td>24/7</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;