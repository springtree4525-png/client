import React from 'react';

function NetworkDownPage() {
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
      <div style={{ fontSize: 90, marginBottom: 24 }}>
        <span className="bi bi-wifi-off" style={{ fontSize: 90 }}></span>
      </div>
      <h1 style={{ fontWeight: 700, fontSize: 40 }}>No Internet Connection</h1>
      <p style={{ fontSize: 20, margin: '16px 0 32px' }}>
        It looks like your network connection is down or unstable.<br />
        Please check your internet connection and try again.
      </p>
      <button className="btn btn-light mt-4" onClick={() => window.location.reload()}>Retry</button>
    </div>
  );
}

export default NetworkDownPage;
