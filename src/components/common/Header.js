import { Link } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import { FaBell, FaLock } from 'react-icons/fa';
const BASE_URL = process.env.REACT_APP_API_URL || '';


function Header() {
  const [notice, setNotice] = useState('');
  useEffect(() => {
    fetch(`${BASE_URL}/api/notice`)
      .then(res => res.json())
      .then(data => {
        const now = new Date();
        let showNotice = '';
        if (
          data.calendarNotice &&
          data.calendarStart &&
          data.calendarEnd &&
          !isNaN(new Date(data.calendarStart)) &&
          !isNaN(new Date(data.calendarEnd))
        ) {
          const start = new Date(data.calendarStart);
          const end = new Date(data.calendarEnd);
          if (now >= start && now <= end) {
            showNotice = data.calendarNotice;
          } else {
            showNotice = data.regularNotice || '';
          }
        } else {
          showNotice = data.regularNotice || '';
        }
        setNotice(showNotice);
      });
  }, []);
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark">
        <div className="container-fluid px-lg-5">
          <Link className="navbar-brand" style={{ color: 'black' }} to="/">
            <img src='./images/logo.png' style={{ height: '40px' }} />
            <span style={{ fontSize: '25px', paddingLeft: '10px' }}>
              <span className="d-none d-sm-inline">SpringTree Technology Pvt Ltd</span>
              <span className="d-inline d-sm-none">SpringTree Tech</span>
            </span>
          </Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="#navbarNav" aria-expanded="false" aria-label="Toggle navigation" style={{ borderColor: 'black' }}>
            <span className="navbar-toggler-icon" style={{ filter: 'invert(0%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(0%) contrast(100%)' }}></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><Link className="nav-link"
                style={{
                  color: 'black'
                }} to="/">Home</Link></li>
              <li className="nav-item"><Link className="nav-link"
                style={{
                  color: 'black'
                }} to="/about">About</Link></li>
              <li className="nav-item dropdown">
                <span className="nav-link dropdown-toggle" id="servicesDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false"
                  style={{
                    cursor: 'pointer',
                    color: 'black'
                  }}>Services</span>
                <ul className="dropdown-menu" aria-labelledby="servicesDropdown">
                  <li><Link className="dropdown-item"
                    style={{
                      color: 'black'
                    }} to="/services/software-development">Software Development</Link></li>
                  <li><Link className="dropdown-item"
                    style={{
                      color: 'black'
                    }} to="/services/software-training">Software Training</Link></li>
                  <li><Link className="dropdown-item"
                    style={{
                      color: 'black'
                    }} to="/services/corporate-training">Corporate Training</Link></li>
                </ul>
              </li>
              <li className="nav-item"><Link className="nav-link"
                style={{
                  color: 'black'
                }} to="/carrier">Carrier</Link></li>
              <li className="nav-item"><Link className="nav-link"
                style={{
                  color: 'black'
                }} to="/contact">Contact</Link></li>
              
              <li className="nav-item">
                <span className='btn btn-warning p-lg-0 py-lg-0'>
                  <Link className="nav-link"
                    style={{ color: 'black', display: 'flex', alignItems: 'center', gap: '6px' }}
                    to="/student-login">
                    <FaLock style={{ marginRight: '2px' }} />
                    Student Login
                  </Link>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div style={{
        width: '100%',
        background: '#ffe066',
        color: '#222',
        fontWeight: 600,
        fontSize: '1rem',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        position: 'relative',
        zIndex: 1
      }}>
        <style>{`
          @keyframes notice-marquee { 
          0% { 
          transform: translateX(100%); 
          } 100% { 
           transform: translateX(-100%); 
           } 
          }
        `}</style>
        <span style={{
          display: 'inline-block',
          paddingLeft: '40%',
          animation: 'notice-marquee 20s linear infinite'
        }}>
          <span><FaBell style={{ marginRight: '8px', color: '#ef5800ff' }} />{notice ? notice : 'No notice available.'} </span>
        </span>
      </div>
    </>
  );
}

export default Header;
