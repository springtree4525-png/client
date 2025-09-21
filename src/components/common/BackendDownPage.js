import React from 'react';

function BackendDownPage() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #f44336 0%, #ff9800 100%)',
      color: 'white',
      textAlign: 'center',
      padding: 32
    }}>
      <div style={{ fontSize: 80, marginBottom: 24 }}>
        <span className="bi bi-exclamation-triangle-fill" style={{ fontSize: 80 }}></span>
      </div>
      <h1 style={{ fontWeight: 700, fontSize: 40 }}>Backend Server Unavailable</h1>
      <p style={{ fontSize: 20, margin: '16px 0 32px' }}>
        Sorry, we are unable to connect to the backend server.<br />
        Please check your server connection or try again later.
      </p>
      <div style={{ fontSize: 16, opacity: 0.85 }}>
        <strong>Possible reasons:</strong>
        <ul style={{ textAlign: 'left', margin: '16px auto', maxWidth: 400 }}>
          <li>The backend server is not running.</li>
          <li>Network issues or firewall blocking the connection.</li>
          <li>Incorrect API URL configuration.</li>
        </ul>
      </div>
      <button className="btn btn-light mt-4" onClick={() => window.location.reload()}>Retry</button>
    </div>
  );
}

export default BackendDownPage;
