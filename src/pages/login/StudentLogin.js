import React from 'react';
import Header from '../../components/common/Header';
import Footer from '../../components/common/Footer';
function StudentLogin() {
  return (
<div style={{
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column'
}}>
  <Header />
  <div style={{
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center'
  }}>
    <span role="img" aria-label="construction" style={{fontSize: '3rem', marginBottom: '1rem'}}>🚧</span>
    Student Portal Comming Soon
  </div>
  <Footer />
</div>
  );
}

export default StudentLogin;
