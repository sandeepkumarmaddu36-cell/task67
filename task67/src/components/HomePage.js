import React from 'react';
import './HomePage.css';

function HomePage() {
  return (
    <div className="home-page">
      <div className="hero-section">
        <h1>Welcome to Our Store</h1>
        <p>Discover amazing products at unbeatable prices</p>
        <button className="hero-btn">Shop Now</button>
      </div>

      <div className="featured-section">
        <h2>Featured Categories</h2>
        <div className="categories-grid">
          <div className="category-card">
            <h3>Electronics</h3>
            <p>Latest gadgets and devices</p>
          </div>
          <div className="category-card">
            <h3>Fashion</h3>
            <p>Trendy clothing and accessories</p>
          </div>
          <div className="category-card">
            <h3>Home & Garden</h3>
            <p>Everything for your home</p>
          </div>
          <div className="category-card">
            <h3>Sports</h3>
            <p>Athletic gear and equipment</p>
          </div>
        </div>
      </div>

      <div className="promotions-section">
        <h2>Special Offers</h2>
        <div className="promo-banner">
          <div className="promo-card">
            <h3>Summer Sale</h3>
            <p>Up to 50% off</p>
          </div>
          <div className="promo-card">
            <h3>Free Shipping</h3>
            <p>On orders over $50</p>
          </div>
          <div className="promo-card">
            <h3>Member Rewards</h3>
            <p>Earn points on every purchase</p>
          </div>
        </div>
      </div>

      <div className="info-section">
        <div className="info-card">
          <h4>Fast Delivery</h4>
          <p>Quick and reliable shipping to your door</p>
        </div>
        <div className="info-card">
          <h4>Secure Payment</h4>
          <p>Safe and secure payment options</p>
        </div>
        <div className="info-card">
          <h4>Customer Support</h4>
          <p>24/7 customer support available</p>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
