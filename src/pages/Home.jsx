import React from 'react';
import { Award, Star } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import FeatureSection from '../components/FeatureSection';
import Button from '../components/Button';

// How It Works Component
const HowItWorks = () => {
  const steps = [
    { number: "1", title: "Request Quote", description: "Get instant pricing" },
    { number: "2", title: "Book Shipment", description: "Schedule your delivery" },
    { number: "3", title: "Track Order", description: "Monitor in real-time" },
    { number: "4", title: "Get Delivered", description: "Receive your package" }
  ];

  return (
    <section className="how-it-works">
      <div className="container">
        <h2 className="section-title">How It Works</h2>
        <p className="section-subtitle">Simple steps to ship your packages worldwide</p>
        
        <div className="steps-grid">
          {steps.map((step, index) => (
            <div key={index} className="step-card">
              <div className="step-number">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Certifications Component
const Certifications = () => {
  const certs = [
    { title: "ISO 9001", description: "Quality Management" },
    { title: "IATA Certified", description: "Air Transport" },
    { title: "C-TPAT", description: "Customs Security" },
    { title: "AEO Certified", description: "Economic Operator" }
  ];

  return (
    <section className="certifications">
      <div className="container">
        <h2 className="section-title">Our Certifications & Achievements</h2>
        <p className="section-subtitle">Recognized for excellence in global logistics</p>
        
        <div className="cert-grid">
          {certs.map((cert, index) => (
            <div key={index} className="cert-card">
              <Award size={40} />
              <h3>{cert.title}</h3>
              <p>{cert.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Testimonials Component
const Testimonials = () => {
  const reviews = [
    {
      name: "Sarah Johnson",
      company: "Tech Corp",
      rating: 5,
      text: "Excellent service! Our shipments always arrive on time and in perfect condition. Highly recommend!"
    },
    {
      name: "David Chen",
      company: "Global Traders",
      rating: 5,
      text: "Professional team and great tracking system. They handle our international shipments with care."
    },
    {
      name: "Emily Martinez",
      company: "Fashion House",
      rating: 5,
      text: "Best logistics partner we've worked with. Reliable, efficient, and excellent customer service."
    }
  ];

  return (
    <section className="testimonials">
      <div className="container">
        <h2 className="section-title">What Our Clients Say</h2>
        <p className="section-subtitle">Real feedback from our satisfied customers</p>
        
        <div className="testimonials-grid">
          {reviews.map((review, index) => (
            <div key={index} className="testimonial-card">
              <div className="stars">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="#fbbf24" stroke="#fbbf24" />
                ))}
              </div>
              <p className="testimonial-text">{review.text}</p>
              <div className="testimonial-author">
                <strong>{review.name}</strong>
                <span>{review.company}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="rating-summary">
          <h3>Overall Customer Rating</h3>
          <div className="rating-display">
            <span className="rating-number">4.8</span>
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} fill="#fbbf24" stroke="#fbbf24" />
              ))}
            </div>
          </div>
          <p>Based on 2,547 reviews</p>
        </div>
      </div>
    </section>
  );
};

// CTA Component
const CTASection = () => (
  <section className="cta-section">
    <div className="container">
      <h2>Ready to Ship with Us?</h2>
      <p>Experience the difference of professional global shipping services</p>
      <div className="cta-buttons">
        <Button variant="primary">Get Started</Button>
        <Button variant="secondary">Learn More</Button>
      </div>
    </div>
  </section>
);

// Main Home Page
const Home = () => (
  <>
    <HeroSection />
    <FeatureSection />
    <HowItWorks />
    <Certifications />
    <Testimonials />
    <CTASection />
  </>
);

export default Home;