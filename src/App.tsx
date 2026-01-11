import React from 'react';
import './styles.css';

export default function App() {
  const scrollToFeatures = () => {
    document.getElementById('features-section')!.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="container header-content">
          <div className="logo">
            <span className="logo-text">MessageHub</span>
          </div>
          <a href="tel:+918001234567" className="phone-link">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"></path>
            </svg>
            +91 800 123 4567
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-text">
            <p className="hero-subtitle">Complete Communication Solution</p>
            <h1 className="hero-title">
              Reach your audience instantly via <span style={{ color: '#1e90ff' }}>Text, Voice & Email</span>
            </h1>
            <p className="hero-description">
              Transform your business communication with MessageHub. Deploy marketing campaigns, send notifications, and connect with customers through multiple channels seamlessly.
            </p>
            <a href="tel:+918001234567" className="cta-button">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '8px' }}>
                <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"></path>
              </svg>
              Contact +91 800 123 4567
            </a>
            <p className="cta-subtext">Get started with our unified messaging platform today</p>
            <button className="scroll-down-btn" onClick={scrollToFeatures} aria-label="Scroll down">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 5v14M19 12l-7 7-7-7" />
              </svg>
            </button>
          </div>

          <div className="hero-visual">
            <div className="message-card message-1">
              <div className="message-header">
                <span className="message-sender">MessageHub Alert</span>
                <span className="message-time">Now</span>
              </div>
              <p className="message-text">Your payment of $249.99 has been processed successfully ✓</p>
            </div>

            <div className="message-card message-2">
              <div className="message-header">
                <span className="message-sender">Marketing Blast</span>
                <span className="message-time">3 min ago</span>
              </div>
              <p className="message-text">Limited offer: Get 40% discount on all plans. Code: WINTER40</p>
            </div>

            <div className="message-card message-3">
              <div className="message-header">
                <span className="message-sender">Voice Alert</span>
                <span className="message-time">8 min ago</span>
              </div>
              <p className="message-text">Your delivery will arrive today between 3-5 PM 🚚</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Intro */}
      <section className="features-intro" id="features-section">
        <div className="container">
          <h2 className="section-title">Everything you need in <span style={{ color: '#1e90ff' }}>one platform</span></h2>
          <p className="section-subtitle">Advanced tools built to help you connect with customers effectively</p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="features">
        <div className="container features-grid">
          <div className="feature-card">
            <h3 className="feature-title">Bulk Text Messages</h3>
            <p className="feature-description">
              Send thousands of text messages instantly. Perfect for announcements, reminders, and time-critical updates to your customer base.
            </p>
            <ul className="feature-list">
              <li>Worldwide message delivery</li>
              <li>Real-time delivery reports</li>
              <li>Scheduled message sending</li>
              <li>Contact list management</li>
            </ul>
          </div>

          <div className="feature-card">
            <h3 className="feature-title">Voice Broadcasting</h3>
            <p className="feature-description">
              Deliver pre-recorded voice messages to thousands of recipients simultaneously with crystal clear audio quality.
            </p>
            <ul className="feature-list">
              <li>Professional voice quality</li>
              <li>Interactive voice response</li>
              <li>Call analytics dashboard</li>
              <li>Custom caller ID</li>
            </ul>
          </div>

          <div className="feature-card">
            <h3 className="feature-title">Email Marketing</h3>
            <p className="feature-description">
              Create beautiful email campaigns with drag-and-drop builder. Track opens, clicks, and conversions in real-time.
            </p>
            <ul className="feature-list">
              <li>Professional templates</li>
              <li>A/B testing capabilities</li>
              <li>Automated workflows</li>
              <li>Advanced segmentation</li>
            </ul>
          </div>

          <div className="feature-card">
            <h3 className="feature-title">API Integration</h3>
            <p className="feature-description">
              Seamlessly integrate with your existing systems using our powerful REST API and comprehensive documentation.
            </p>
            <ul className="feature-list">
              <li>RESTful API endpoints</li>
              <li>Webhook notifications</li>
              <li>SDKs for all languages</li>
              <li>Detailed documentation</li>
            </ul>
          </div>

          <div className="feature-card">
            <h3 className="feature-title">Advanced Reports</h3>
            <p className="feature-description">
              Monitor campaign performance with comprehensive analytics. Export data and generate custom reports instantly.
            </p>
            <ul className="feature-list">
              <li>Visual data dashboards</li>
              <li>Campaign comparison</li>
              <li>Export to CSV/PDF</li>
              <li>ROI tracking</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="industries">
        <div className="container">
          <h2 className="section-title">Trusted across <span style={{ color: '#1e90ff' }}>industries</span></h2>
          <p className="section-subtitle">Companies of all sizes rely on our platform</p>

          <div className="industries-grid">
            <div className="industry-card">
              <div className="industry-icon">🏢</div>
              <h3 className="industry-title">Real Estate</h3>
              <p className="industry-description">
                Property alerts, open house reminders, and client follow-ups automated for real estate professionals.
              </p>
            </div>

            <div className="industry-card">
              <div className="industry-icon">🏨</div>
              <h3 className="industry-title">Hospitality</h3>
              <p className="industry-description">
                Reservation confirmations, guest feedback collection, and special offers for hotels and restaurants.
              </p>
            </div>

            <div className="industry-card">
              <div className="industry-icon">🏪</div>
              <h3 className="industry-title">Retail</h3>
              <p className="industry-description">
                Sales notifications, inventory updates, and customer loyalty programs for retail businesses.
              </p>
            </div>

            <div className="industry-card">
              <div className="industry-icon">⚕️</div>
              <h3 className="industry-title">Medical</h3>
              <p className="industry-description">
                Appointment scheduling, prescription reminders, and health tips for medical practices.
              </p>
            </div>

            <div className="industry-card">
              <div className="industry-icon">🎓</div>
              <h3 className="industry-title">Schools</h3>
              <p className="industry-description">
                Student attendance alerts, event notifications, and parent communication for educational institutions.
              </p>
            </div>

            <div className="industry-card">
              <div className="industry-icon">🚗</div>
              <h3 className="industry-title">Automotive</h3>
              <p className="industry-description">
                Service reminders, appointment confirmations, and special promotions for auto dealerships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-card">
          <h2 className="cta-title">Start connecting with your customers today</h2>
          <p className="cta-description">
            Join over 10,000 businesses already using MessageHub to grow their customer engagement.
          </p>
          <a href="tel:+918001234567" className="cta-button">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '8px' }}>
              <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"></path>
            </svg>
            Contact +91 800 123 4567
          </a>
          <p className="cta-card-subtext">Speak with our team to learn more about our platform</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-content">
          <p className="footer-text">© 2026 MessageHub</p>
          <p className="footer-link">Powered by TechSolutions</p>
        </div>
      </footer>
    </div>
  );
}