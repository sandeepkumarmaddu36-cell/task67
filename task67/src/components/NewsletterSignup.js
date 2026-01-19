import React, { useState } from 'react';
import './NewsletterSignup.css';

const NewsletterSignup = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [category, setCategory] = useState('all');
  const [frequency, setFrequency] = useState('weekly');
  const [subscribed, setSubscribed] = useState(false);

  const categories = [
    { id: 'all', name: 'All Categories' },
    { id: 'electronics', name: 'Electronics' },
    { id: 'fashion', name: 'Fashion & Beauty' },
    { id: 'home', name: 'Home & Kitchen' },
    { id: 'sports', name: 'Sports & Fitness' },
    { id: 'books', name: 'Books & Media' }
  ];

  const frequencies = [
    { id: 'daily', name: 'Daily' },
    { id: 'weekly', name: 'Weekly' },
    { id: 'biweekly', name: 'Twice a Month' },
    { id: 'monthly', name: 'Monthly' }
  ];

  const benefits = [
    'Exclusive offers & discounts',
    'Early access to sales',
    'New product announcements',
    'Personalized recommendations',
    'Member-only deals'
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email && name) {
      // In real app, send data to backend
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setName('');
      }, 2000);
    }
  };

  if (subscribed) {
    return (
      <div className="newsletter-success">
        <div className="success-icon">🎉</div>
        <h3>Successfully Subscribed!</h3>
        <p>Thank you for subscribing to our newsletter.</p>
        <p>Check your inbox for a confirmation email.</p>
        <button onClick={() => setSubscribed(false)} className="back-btn">
          Subscribe Another Email
        </button>
      </div>
    );
  }

  return (
    <div className="newsletter-signup">
      <div className="newsletter-header">
        <h2>Stay Updated!</h2>
        <p>Subscribe to our newsletter and never miss a deal</p>
      </div>

      <div className="newsletter-content">
        <div className="benefits-section">
          <h3>Why Subscribe?</h3>
          <ul className="benefits-list">
            {benefits.map((benefit, index) => (
              <li key={index}>
                <span className="check-icon">✓</span>
                {benefit}
              </li>
            ))}
          </ul>
          <div className="stats">
            <div className="stat">
              <div className="stat-number">50K+</div>
              <div className="stat-label">Subscribers</div>
            </div>
            <div className="stat">
              <div className="stat-number">30%</div>
              <div className="stat-label">Exclusive Discount</div>
            </div>
            <div className="stat">
              <div className="stat-number">24h</div>
              <div className="stat-label">Early Access</div>
            </div>
          </div>
        </div>

        <div className="signup-section">
          <form onSubmit={handleSubscribe} className="signup-form">
            <div className="form-group">
              <label>Your Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label>Preferred Categories</label>
              <div className="category-tags">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    type="button"
                    className={`category-tag ${category === cat.id ? 'selected' : ''}`}
                    onClick={() => setCategory(cat.id)}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Email Frequency</label>
              <div className="frequency-options">
                {frequencies.map(freq => (
                  <label key={freq.id} className="frequency-option">
                    <input
                      type="radio"
                      name="frequency"
                      value={freq.id}
                      checked={frequency === freq.id}
                      onChange={(e) => setFrequency(e.target.value)}
                    />
                    <span>{freq.name}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="privacy-note">
              <label className="checkbox-label">
                <input type="checkbox" required />
                <span>
                  I agree to receive promotional emails and accept the{' '}
                  <a href="/privacy">Privacy Policy</a>
                </span>
              </label>
            </div>

            <button type="submit" className="subscribe-btn">
              Subscribe Now
            </button>
          </form>

          <div className="social-proof">
            <div className="testimonial">
              <p>"Thanks to the newsletter, I saved 40% on my last purchase!"</p>
              <span className="author">- Sarah M., Premium Member</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsletterSignup;