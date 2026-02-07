import React from 'react';

const Dashboard = ({ onLogout }) => {
  return (
    <div className="dashboard-container">
      {/* Dashboard Navbar */}
      <nav className="navbar glass-panel dashboard-nav">
        <div className="logo">
          <span className="logo-icon">🌱</span>
          <span className="logo-text">Smart Farmer</span>
        </div>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#prices">Prices</a></li>
          <li><a href="#dashboard" className="active-link">Farmer Dashboard</a></li>
        </ul>
        <div className="nav-actions user-actions">
          <div className="user-info">
            <span className="welcome-text">Welcome, <b>Rajesh</b></span>
            <div className="avatar">RK</div>
          </div>
        </div>
      </nav>

      <div className="dashboard-content">
        {/* Left Column: Advisory & Quick Actions */}
        <div className="dash-column left-col">
          <div className="dash-card glass-panel">
            <h3>My Crop Overview</h3>
            <div className="crop-list">
              <div className="crop-item">
                <div className="crop-header">
                  <span className="crop-name">Wheat Farm A</span>
                  <span className="badge badge-success">Tillering</span>
                </div>
                <div className="crop-detail">Next: Irrigation (3 days)</div>
                <div className="progress-bar"><div className="progress" style={{width: '45%'}}></div></div>
              </div>
              <div className="crop-item">
                <div className="crop-header">
                  <span className="crop-name">Rice Farm B</span>
                  <span className="badge badge-warning">Vegetative</span>
                </div>
                <div className="crop-detail">Next: Fertilizer (2 days)</div>
                <div className="progress-bar"><div className="progress" style={{width: '30%'}}></div></div>
              </div>
              <div className="crop-item">
                <div className="crop-header">
                  <span className="crop-name">Rice Field C</span>
                  <span className="badge badge-info">Flowering</span>
                </div>
                <div className="crop-detail">Next: Pest Control (5 days)</div>
                <div className="progress-bar"><div className="progress" style={{width: '70%'}}></div></div>
              </div>
            </div>
          </div>

          <div className="dash-card glass-panel">
            <h3>Quick Actions</h3>
            <div className="action-grid">
              <button className="action-btn"><span>💰</span> Log Expense</button>
              <button className="action-btn"><span>📊</span> Analytics</button>
              <button className="action-btn"><span>🌾</span> Advisory</button>
              <button className="action-btn"><span>🚜</span> Equipment</button>
            </div>
          </div>
        </div>

        {/* Center Column: Analytics */}
        <div className="dash-column center-col">
          <div className="dash-card glass-panel">
            <h3>Profit & Loss Trend (12 Months)</h3>
            <div className="chart-container line-chart-mockup">
              {/* CSS Mockup for Line Chart */}
              <div className="chart-line"></div>
              <div className="chart-grid"></div>
            </div>
          </div>

          <div className="charts-row">
            <div className="dash-card glass-panel half-card">
              <h3>Expense Breakdown</h3>
              <div className="chart-container pie-chart-mockup">
                <div className="pie-segment"></div>
                <div className="pie-legend">
                  <span>Seeds</span><span>Labor</span><span>Water</span>
                </div>
              </div>
            </div>
            <div className="dash-card glass-panel half-card">
              <h3>Market Analysis</h3>
              <div className="chart-container bar-chart-mockup">
                <div className="bar" style={{height: '60%'}}></div>
                <div className="bar" style={{height: '80%'}}></div>
                <div className="bar" style={{height: '40%'}}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Profile & Feed */}
        <div className="dash-column right-col">
          <div className="dash-card glass-panel profile-card">
            <div className="avatar-large">RK</div>
            <h3>Rajesh Kumar</h3>
            <p className="contact-info">+91 98765 43210</p>
            <div className="profile-buttons">
              <button className="btn btn-primary btn-sm full-width">Add Crop</button>
              <button className="btn btn-outline btn-sm full-width" onClick={onLogout}>Log Out</button>
            </div>
          </div>

          <div className="dash-card glass-panel">
            <h3>Real-time Mandi Prices</h3>
            <ul className="price-list">
              <li className="price-item up"><span>Wheat</span> <span>₹2800/q ↑</span></li>
              <li className="price-item down"><span>Rice</span> <span>₹7000/q ↓</span></li>
              <li className="price-item up"><span>Maize</span> <span>₹2400/q ↑</span></li>
            </ul>
          </div>

          <div className="dash-card glass-panel advisory-card">
            <h3>Smart Advisory Feed</h3>
            <div className="feed-item warning">
              <p>⛈️ <b>Weather Alert:</b> Heavy rain expected in 2 days. Delay irrigation.</p>
            </div>
            <div className="feed-item success">
              <p>💡 <b>Tip:</b> Wheat prices are up. Good time to sell.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;