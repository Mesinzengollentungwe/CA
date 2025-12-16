import React from 'react';
import { MapPin, Package, Award, Clock, Plane, Ship, Truck, Shield } from 'lucide-react';
import TrackingCard from './TrackingCard';

const FeatureSection = () => {

  const trackingData = [
    {
      icon: MapPin,
      title: "GLOBAL NETWORK",
      description: "Access our worldwide network of partners to ship anywhere in the world with ease and reliability."
    },
    {
      icon: Package,
      title: "QUALITY ASSURANCE", 
      description: "We ensure the highest quality standards in packaging and handling your precious cargo."
    },
    {
      icon: Award,
      title: "CERTIFIED SERVICE",
      description: "Our certified team provides professional logistics solutions tailored to your needs."
    },
    {
      icon: Clock,
      title: "SWIFT DELIVERY",
      description: "Experience fast and efficient delivery services with real-time tracking capabilities."
    }
  ];

  // Different shipping methods we offer
  const shippingServices = [
    {
      icon: Plane,
      title: "Air Freight",
      description: "Fast and reliable air cargo services for time-sensitive shipments worldwide."
    },
    {
      icon: Ship,
      title: "Sea Freight", 
      description: "Cost-effective ocean freight solutions for bulk and container shipments."
    },
    {
      icon: Truck,
      title: "Ground Transport",
      description: "Efficient land transportation services for domestic and cross-border deliveries."
    },
    {
      icon: Package,
      title: "Warehousing",
      description: "Secure storage facilities with inventory management and distribution services."
    }
  ];

  const whyChooseUsFeatures = [
    {
      icon: MapPin,
      title: "Global Network",
      description: "Extensive coverage across 150+ countries worldwide."
    },
    {
      icon: Shield,
      title: "Secure Shipping", 
      description: "Advanced security measures to protect your cargo."
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Round-the-clock customer service and tracking."
    },
    {
      icon: Award,
      title: "Real-time Tracking",
      description: "Monitor your shipment every step of the way."
    }
  ];

  const renderServiceCard = (service, idx) => {
    const IconComponent = service.icon;
    return (
      <div key={idx} className="service-card">
        <div className="service-icon">
          <IconComponent size={40} />
        </div>
        <h3>{service.title}</h3>
        <p>{service.description}</p>
        <a href="#" className="service-link">Learn More →</a>
      </div>
    );
  };

  return (
    <React.Fragment>
      {}
      <section className="tracking-section">
        <div className="container">
          <div className="tracking-grid">
            {trackingData.map((cardData, i) => (
              <TrackingCard key={i} {...cardData} />
            ))}
          </div>
        </div>
      </section>

      {}
      <section className="services-section">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">Comprehensive logistics solutions for all your shipping needs</p>
          
          <div className="services-grid">
            {shippingServices.map((service, serviceIndex) => 
              renderServiceCard(service, serviceIndex)
            )}
          </div>
        </div>
      </section>

      {}
      <section className="why-choose-section">
        <div className="container">
          <h2 className="section-title">Why Choose Us</h2>
          <p className="section-subtitle">We provide exceptional logistics services with a focus on quality and reliability</p>
          
          <div className="features-grid">
            {whyChooseUsFeatures.map((feature, featureIdx) => {
              const FeatureIcon = feature.icon;
              return (
                <div key={featureIdx} className="feature-card">
                  <div className="feature-icon">
                    <FeatureIcon size={32} />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </React.Fragment>
  );
};

export default FeatureSection;