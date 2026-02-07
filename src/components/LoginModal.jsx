import React from 'react';

const LoginModal = ({ isOpen, onClose, onSwitchToRegister, onLogin }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-panel" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>&times;</button>
        <h2>Welcome Back</h2>
        <p style={{marginBottom: '1.5rem', color: '#666'}}>Login to access your dashboard</p>
        <form onSubmit={(e) => {
          e.preventDefault();
          onLogin();
        }}>
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" placeholder="Enter your email" required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="Enter your password" required />
          </div>
          <button type="submit" className="btn btn-primary full-width">Login</button>
        </form>
        <p className="modal-footer">
          Don't have an account? <a href="#" onClick={(e) => { e.preventDefault(); onSwitchToRegister(); }}>Register</a>
        </p>
      </div>
    </div>
  );
};

export default LoginModal;