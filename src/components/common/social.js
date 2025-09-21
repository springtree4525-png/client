import React from 'react';
import { FaWhatsapp, FaInstagram, FaYoutube, FaLinkedin } from 'react-icons/fa';

const whatsappNumber = '+919226954008';
const whatsappLink = `https://wa.me/${whatsappNumber}`;
const instagramLink = 'https://instagram.com/springtreetech';
const youtubeLink = 'https://youtube.com/@springtreetech';
const linkedinLink = 'https://linkedin.com/company/springtreetech';

const styles = {
  container: {
    
    position: 'fixed',
    top: '50%',
    right: '10px',
    transform: 'translateY(-50%)',
    zIndex: 1000,
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    alignItems: 'flex-end',
  },
  button: {
    backgroundColor: '#25D366',
    borderRadius: '50%',
    width: '40px',
    height: '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
    cursor: 'pointer',
    transition: 'box-shadow 0.2s',
  },
  icon: {
    color: 'white',
    fontSize: '22px',
  },
};

function WhatsAppFloatButton() {
  return (
    <div style={{
      background: '#141313',
      height: "200px",
      width: "56px",
      position: 'fixed',
      borderRadius: '10px 0px 0px 10px',
      top: '50%',
      right: '0px',
      transform: 'translateY(-50%)', 
      zIndex: 1000 
    }}>
      <div style={styles.container}>
        <a href={whatsappLink} target="_blank" rel="noopener noreferrer" style={styles.button} title="Chat on WhatsApp">
          <FaWhatsapp style={styles.icon} />
        </a>
        <a href={instagramLink} target="_blank" rel="noopener noreferrer" style={{ ...styles.button, backgroundColor: '#E1306C' }} title="Instagram">
          <FaInstagram style={styles.icon} />
        </a>
        <a href={youtubeLink} target="_blank" rel="noopener noreferrer" style={{ ...styles.button, backgroundColor: '#FF0000' }} title="YouTube">
          <FaYoutube style={styles.icon} />
        </a>
        <a href={linkedinLink} target="_blank" rel="noopener noreferrer" style={{ ...styles.button, backgroundColor: '#0077B5' }} title="LinkedIn">
          <FaLinkedin style={styles.icon} />
        </a>
      </div>
    </div>
  );
}

export default WhatsAppFloatButton;
