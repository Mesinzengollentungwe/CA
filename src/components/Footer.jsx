import React from 'react';

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>Our Services</h3>
          <ul>
            <li><a href="#air">Air Freight</a></li>
            <li><a href="#sea">Sea Freight</a></li>
            <li><a href="#ground">Ground Transport</a></li>
            <li><a href="#warehouse">Warehousing</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>Support</h3>
          <ul>
            <li><a href="#track">Track Shipment</a></li>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#support">Customer Support</a></li>
            <li><a href="#terms">Terms & Conditions</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>Contact Info</h3>
          <ul>
            <li>info@globaltrace.com</li>
            <li>237 XXXXXXXX</li>
            <li>123 Shipping Lane</li>
            <li>Port City, PC 12345</li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2025 Tracking - site. All rights reserved.</p>
        <div className="footer-links">
          <p>Privacy Policy</p>
          <p>Terms of Service</p>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;