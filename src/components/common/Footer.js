import React from "react";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaYoutube,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="text-light pt-5 pb-3" style={{ background: '#141313' }}>
      <div className="container">
        <div className="row text-center text-md-start gy-4 gx-2 gx-md-4">


          {/* Qucik Link Section */}
          <div className="col-12 col-sm-6 col-md-3 mb-4">
            <h5 className="fw-bold text-uppercase mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><a href="/about" className="text-light text-decoration-none small">About</a></li>
              <li className="mb-2"><a href="/contact" className="text-light text-decoration-none small">Contact</a></li>
              <li className="mb-2"><a href="/services/software-development" className="text-light text-decoration-none small">Software Development</a></li>
              <li className="mb-2"><a href="/services/software-training" className="text-light text-decoration-none small">Software Training</a></li>
              <li className="mb-2"><a href="/services/corporate-training" className="text-light text-decoration-none small">Corporate Training</a></li>
            </ul>
          </div>

          {/* Contact Section */}
          <div className="col-12 col-sm-6 col-md-3 mb-4">
            <h5 className="fw-bold text-uppercase mb-3">Contact</h5>
            <p className="small d-flex align-items-start justify-content-center justify-content-md-start">
              <FaMapMarkerAlt className="me-2 mt-1 fs-4" /> First Floor, Pitambar Sadan, New Usmanpura, Near Pavan Gas Agency, Cha. Sambhajinagar, Maharashatra 431005
            </p>
            <p className="small d-flex align-items-center justify-content-center justify-content-md-start">
              <FaPhoneAlt className="me-2" /> +91 9226954008 / +91 7798115057
            </p>
            <p className="small d-flex align-items-center justify-content-center justify-content-md-start">
              <FaEnvelope className="me-2" /> support@springtreetech.in
            </p>
            <div className="d-flex justify-content-center justify-content-md-start gap-3 flex-wrap">
              <a href="https://facebook.com/" className="text-light fs-4" target="_blank" rel="noopener noreferrer"><FaFacebook /><span className="visually-hidden">Facebook</span></a>
              <a href="https://twitter.com/" className="text-light fs-4" target="_blank" rel="noopener noreferrer"><FaTwitter /><span className="visually-hidden">Twitter</span></a>
              <a href="https://instagram.com/" className="text-light fs-4" target="_blank" rel="noopener noreferrer"><FaInstagram /><span className="visually-hidden">Instagram</span></a>
              <a href="https://linkedin.com/" className="text-light fs-4" target="_blank" rel="noopener noreferrer"><FaLinkedin /><span className="visually-hidden">LinkedIn</span></a>
              <a href="https://youtube.com/" className="text-light fs-4" target="_blank" rel="noopener noreferrer"><FaYoutube /><span className="visually-hidden">YouTube</span></a>
            </div>
          </div>

          {/* Gallery Section */}
          <div className="col-12 col-sm-6 col-md-3 mb-4">
            <h5 className="fw-bold text-uppercase mb-3">Gallery</h5>
            <div className="d-flexflex-wrap">
              <div className="d-flex gap-1 mb-1">
                <img src="/images/g4.jpeg" alt="Gallery Image 1" className="img-fluid border-1 border-white " width={100} />
                <img src="/images/g5.jpeg" alt="Gallery Image 2" className="img-fluid border-1 border-white" width={100} />
                <img src="/images/g6.jpeg" alt="Gallery Image 3" className="img-fluid border-1 border-white" width={100} />
              </div>
              <div className="d-flex gap-1">
                <img src="/images/g4.jpeg" alt="Gallery Image 1" className="img-fluid border-1 border-white" width={100} />
                <img src="/images/g5.jpeg" alt="Gallery Image 2" className="img-fluid border-1 border-white" width={100} />
                <img src="/images/g6.jpeg" alt="Gallery Image 3" className="img-fluid border-1 border-white" width={100} />
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-top pt-3 mt-3 text-center">
          <small>© 2025 SpringTree Technology Pvt Ltd. All rights reserved.</small>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
