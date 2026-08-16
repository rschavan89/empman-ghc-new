import React from 'react';
import '../styles/components.css';

/**
 * Header Component - Application header/navigation bar.
 */
export function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <h1>Employee Management System</h1>
        <p>Manage your employee records efficiently</p>
      </div>
    </header>
  );
}

/**
 * Alert Component - Display success/error messages.
 */
export function Alert({ type, message, onClose }) {
  return (
    <div className={`alert alert-${type}`}>
      <span>{message}</span>
      {onClose && (
        <button onClick={onClose} className="alert-close">
          ×
        </button>
      )}
    </div>
  );
}

/**
 * LoadingSpinner Component - Loading indicator.
 */
export function LoadingSpinner() {
  return (
    <div className="loading-spinner">
      <div className="spinner"></div>
      <p>Loading...</p>
    </div>
  );
}

/**
 * Button Component - Reusable button.
 */
export function Button({ type = 'button', variant = 'primary', children, ...props }) {
  return (
    <button type={type} className={`btn btn-${variant}`} {...props}>
      {children}
    </button>
  );
}

/**
 * Modal Component - Confirmation dialog.
 */
export function Modal({ title, message, onConfirm, onCancel, isOpen }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>{title}</h2>
        <p>{message}</p>
        <div className="modal-actions">
          <button className="btn btn-primary" onClick={onConfirm}>
            Confirm
          </button>
          <button className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
