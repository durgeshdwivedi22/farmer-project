import React from 'react';

const Hero = ({ onNavigate }) => {
  return (
    <section 
      className="hero" 
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=1920&auto=format&fit=crop')" }}
    >
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1>Smart Farmer Advisory & Management System</h1>
        <p>Data-driven crop recommendations, expense tracking, and profit analysis for modern farmers.</p>
        <div className="hero-buttons">
          <button onClick={() => onNavigate('get-started')} className="btn btn-primary">Get Started</button>
          <button className="btn btn-secondary">View Crop Advisory</button>
        </div>
      </div>
    </section>
  );
};
export default Hero;