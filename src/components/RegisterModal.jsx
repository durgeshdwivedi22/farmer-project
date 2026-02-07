import React from 'react';

const RegisterModal = ({ isOpen, onClose, onSwitchToLogin, onRegister }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-panel" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>&times;</button>
        <h2>Create Account</h2>
        <p style={{marginBottom: '1.5rem', color: '#666'}}>Join Smart Farmer today</p>
        <form onSubmit={(e) => {
          e.preventDefault();
          if (onRegister) onRegister();
        }}>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" placeholder="Enter your name" required />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" placeholder="Enter your email" required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="Create a password" required />
          </div>
          <div className="form-group">
            <label>Confirm Password</label>
            <input type="password" placeholder="Confirm password" required />
          </div>
          <button type="submit" className="btn btn-primary full-width">Register</button>
        </form>
        <p className="modal-footer">
          Already have an account? <a href="#" onClick={(e) => { e.preventDefault(); onSwitchToLogin(); }}>Login</a>
        </p>
      </div>
    </div>
  );
};

export default RegisterModal;