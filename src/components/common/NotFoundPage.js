import React from 'react';

function NotFoundPage() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #232526 0%, #414345 100%)',
      color: 'white',
      textAlign: 'center',
      padding: 32
    }}>
      <div style={{ fontSize: 100, marginBottom: 24 }}>
        <span className="bi bi-emoji-frown" style={{ fontSize: 100 }}></span>
      </div>
      <h1 style={{ fontWeight: 700, fontSize: 48 }}>404 - Page Not Found</h1>
      <p style={{ fontSize: 22, margin: '18px 0 32px' }}>
        Sorry, the page you are looking for does not exist.<br />
        Please check the URL or return to the homepage.
      </p>
      <a href="/" className="btn btn-light mt-4">Go to Home</a>
    </div>
  );
}

export default NotFoundPage;
