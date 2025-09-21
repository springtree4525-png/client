import React from 'react';

const pageOptions = [
  { key: 'home', label: 'Home', icon: 'bi-house-door-fill' },
  { key: 'about', label: 'About', icon: 'bi-info-circle-fill' },
  { key: 'notice', label: 'Notice', icon: 'bi-megaphone-fill' },
  { key: 'softwareDevelopmentManager', label: 'Software Development Manager', icon: 'bi-tools' },
  { key: 'corporateTrainingManager', label: 'Corporate Training Manager', icon: 'bi-tools' },
  { key: 'contact', label: 'Contact', icon: 'bi-envelope-fill' },
  { key: 'courses', label: 'Courses', icon: 'bi-journal-bookmark-fill' },
  { key: 'sliders', label: 'Slider', icon: 'bi-sliders' },
  { key: 'enquiry', label: 'Enquiry', icon: 'bi-person-lines-fill' },
  { key: 'carrier', label: 'Carrier', icon: 'bi-briefcase-fill' },
  { key: 'carrierJobManager', label: 'Carrier Job Manager', icon: 'bi-briefcase-fill' },
  // { key: 'chatbotQuestions', label: 'Chatbot Questions', icon: 'bi-chat-dots-fill' },
  { key: 'faqManager', label: 'Chatbot FAQ Answers', icon: 'bi-question-circle-fill' },
];

function AdminSidebar({ selectedPage, setSelectedPage, handleLogout }) {
  return (
    <div className="col-md-3 mb-3">
      <div className="list-group mb-3" style={{ minHeight: '400px', maxHeight: '80vh', overflowY: 'auto' }}>
        {pageOptions.map((opt) => (
          <button
            key={opt.key}
            className={`list-group-item list-group-item-action${selectedPage === opt.key ? ' active' : ''}`}
            onClick={() => setSelectedPage(opt.key)}
          >
            {opt.icon && <i className={`bi ${opt.icon} me-2`} style={{ color: 'black' }}></i>}
            {opt.label}
          </button>
        ))}
      </div>
      <button className="btn btn-danger w-100" onClick={handleLogout}>
        <i className="bi bi-box-arrow-right me-2" style={{ color: 'black' }}></i>Logout
      </button>
    </div>
  );
}

export default AdminSidebar;
