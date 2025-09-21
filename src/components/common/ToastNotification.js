import React, { useEffect } from 'react';

function ToastNotification({ show, message, type = 'success', onClose }) {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  if (!show) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 20,
      right: 20,
      zIndex: 9999,
      minWidth: 250,
      background: type === 'success' ? '#198754' : '#dc3545',
      color: 'white',
      borderRadius: 6,
      boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
      padding: '12px 24px',
      fontWeight: 600,
      fontSize: 16,
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }}>
      <span dangerouslySetInnerHTML={{ __html: type === 'success' ? '<span class="bi bi-check-circle"></span>' : '<span class="bi bi-x-octagon"></span>' }} />
      <span>{message}</span>
    </div>
  );
}

export default ToastNotification;
