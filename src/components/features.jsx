import React from 'react';

const featuresList = [
  { title: "Crop Recommendation", icon: "🌾" },
  { title: "Expense & Profit Tracking", icon: "💰" },
  { title: "Market Price Analysis", icon: "📈" },
  { title: "Smart Advisory & Analytics", icon: "📊" },
  { title: "Helpline & Support", icon: "🎧" }
];

const Features = () => {
  return (
    <section className="features-section">
      <div className="features-grid">
        {featuresList.map((feature, index) => (
          <div key={index} className="feature-card glass-panel">
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};
export default Features;