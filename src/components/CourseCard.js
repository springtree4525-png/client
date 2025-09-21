import React, { useState } from 'react';
import '../course-animations.css';
import EnrollModal from './EnrollModal';

function getImageUrl(image) {
  if (!image) return '/default-image.jpg';
  const base = process.env.REACT_APP_API_URL;
  if (image.startsWith('http')) return image;
  return base + (image.startsWith('/') ? image : '/' + image);
}

function CourseCard({ course }) {
  const [showEnroll, setShowEnroll] = useState(false);
  const handleEnroll = async (form) => {
    await fetch(`${process.env.REACT_APP_API_URL}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, course: course.name }),
    });
  };
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: course.name,
        text: course.description,
        url: window.location.href,
      });
    } else {
      window.alert('Share not supported on this browser.');
    }
  };
  return (
    <div className="card h-100 shadow-sm">
      <img src={getImageUrl(course.image)} className="card-img-top course-card-img" alt={course.name} style={{ height: 180, objectFit: 'cover' }} />
      <div className="card-body">
        <h6 className="card-title">{course.name}</h6>
        <p className="card-text mb-1"
         style={{
           fontSize: '0.75rem'
            }}><strong><span className='bi bi-person pe-1'></span>By:</strong> {course.by}</p>
        <p className="card-text mb-1"
         style={{
           fontSize: '0.75rem'
            }}><strong><span className='bi bi-clock pe-1'></span>Duration:</strong> {course.duration}</p>
        <p className="card-text mb-1"
         style={{
           fontSize: '0.75rem' 
           }}><strong><span className='bi bi-star pe-1'></span>Ratings:</strong><span className="text-muted">({course.ratings})</span> <span className="text-warning">{'★'.repeat(Math.round(course.ratings))}</span> </p>
        <p className="card-text"
         style={{
           fontSize: '0.75rem'
            }}>{course.description}</p>
        <div className="d-flex gap-2 mt-3">
          <button className="btn flex-fill" onClick={() => setShowEnroll(true)}
           style={{
            background: '#FF7918'
          }}>Enroll</button>
          <button className="btn btn-outline-secondary flex-fill" onClick={handleShare}>Share</button>
        </div>
      </div>
      <EnrollModal show={showEnroll} onClose={() => setShowEnroll(false)} onSubmit={handleEnroll} courseName={course.name} />
    </div>
  );
}

export default CourseCard;
