import React, { useRef, useState } from 'react';
import CourseCard from './CourseCard';
import './course-slider.css';

function CourseSlider({ courses, visible = 4 }) {
  const [start, setStart] = useState(0);
  const [cardsVisible, setCardsVisible] = useState(visible);
  const scrollRef = useRef();
  const maxStart = Math.max(0, courses.length - cardsVisible);

  React.useEffect(() => {
    function handleResize() {
      if (window.innerWidth <= 767) {
        setCardsVisible(1);
      } else {
        setCardsVisible(visible);
      }
    }
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [visible]);

  const [paused, setPaused] = React.useState(false);
  React.useEffect(() => {
    if (courses.length <= cardsVisible || paused) return;
    let rotating = false;
    const interval = setInterval(() => {
      setStart((prev) => {
        if (prev < maxStart) {
          return prev + 1;
        } else if (!rotating) {
          rotating = true;
          setTimeout(() => {
            courses.push(courses.shift());
            setStart(0);
            rotating = false;
          }, 400);
          return prev;
        }
        return prev;
      });
    }, 1300);
    return () => clearInterval(interval);
  }, [courses, cardsVisible, maxStart, paused]);

  const handleLeft = () => {
    setStart((prev) => Math.max(0, prev - 1));
  };
  const handleRight = () => {
    setStart((prev) => Math.min(maxStart, prev + 1));
  };


  const visibleCourses = courses.slice(start, start + cardsVisible);

  return (
    <div className="course-slider-wrap position-relative">
      <button
        className="slider-btn slider-btn-left"
        onClick={handleLeft}
        disabled={start === 0}
        aria-label="Previous"
      >
        <span style={{ fontSize: '2rem', lineHeight: 1, display: 'block' }}>&#x2039;</span>
      </button>
      <div
        className="course-slider-row"
        ref={scrollRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {visibleCourses.map((course, idx) => (
          <div
            className={
              'course-slider-card' + (idx === 0 ? ' slide-in' : '')
            }
            key={course._id}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onMouseDown={() => setPaused(true)}
            onTouchStart={() => setPaused(true)}
          >
            <CourseCard course={course} />
          </div>
        ))}
      </div>
      <button
        className="slider-btn slider-btn-right"
        onClick={handleRight}
        disabled={start === maxStart}
        aria-label="Next"
      >
        <span style={{ fontSize: '2rem', lineHeight: 1, display: 'block' }}>&#x203A;</span>
      </button>
    </div>
  );
}

export default CourseSlider;
