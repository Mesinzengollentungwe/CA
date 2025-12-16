import React from 'react';
import Button from './Button';

const HeroSection = () => (
  <section className="hero">
    <div className="hero-overlay"></div>
    <div className="container">
      <div className="hero-content">
        <h1 className="hero-title">
          Global Shipping &<br />
          <span className="hero-subtitle">Logistics Solutions</span>
        </h1>
        <p className="hero-description">
          Your trusted partner for seamless global shipping solutions.<br />
          Get your cargo delivered on time, every time.
        </p>
        <div className="hero-buttons">
          <Button variant="primary">Track Package</Button>
          <Button variant="secondary">Get Started</Button>
        </div>
      </div>
      
      <div className="stats">
        <div className="stat-item">
          <div className="stat-number">150+</div>
          <div className="stat-label">Countries Served</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">10k+</div>
          <div className="stat-label">Happy Customers</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">1M+</div>
          <div className="stat-label">Packages Delivered</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">98%</div>
          <div className="stat-label">Customer Satisfaction</div>
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;