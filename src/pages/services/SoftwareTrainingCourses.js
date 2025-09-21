import React, { useEffect, useState } from 'react';
import CourseCard from '../../components/CourseCard';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function SoftwareTrainingCourses() {
  const [courses, setCourses] = useState([]);
  const [coursesLoading, setCoursesLoading] = useState(true);

  useEffect(() => {
    fetch(`${BASE_URL}/api/courses`)
      .then((res) => res.json())
      .then((coursesData) => {
        setCourses(coursesData);
        setCoursesLoading(false);
      })
      .catch(() => setCoursesLoading(false));
  }, []);

  return (
    <div className="container mt-5 pb-4 ">
      <h2 className="mb-4">Our Software tranining</h2>
      {coursesLoading ? (
        <div>Loading courses...</div>
      ) : (
        <div className="row g-4">
          {courses.length === 0 && <div>No courses found.</div>}
          {courses.map((course) => (
            <div className="col-md-3" key={course._id}>
              <CourseCard course={course} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SoftwareTrainingCourses;
