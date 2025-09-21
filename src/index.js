
import React from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import './custom-bootstrap.css';
import './global-style.css';
import './course-card-fontsize.css';

// Import Rubik font from Google Fonts
const rubikFont = document.createElement('link');
rubikFont.rel = 'stylesheet';
rubikFont.href = 'https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;700&display=swap';
document.head.appendChild(rubikFont);
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
