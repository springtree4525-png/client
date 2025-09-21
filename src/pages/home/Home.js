import React, { useEffect, useState } from 'react';
import CourseCard from '../../components/CourseCard';
import CourseSlider from '../../components/CourseSlider';
import '../../components/course-slider.css';
import SliderSection from '../../components/SliderSection';
import CorporateTraining from '../services/CorporateTraining';
import SoftwareDevelopment from '../services/SoftwareDevelopment';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function Home() {
  const [data, setData] = useState({ heading: '', text: '', heading2: '', text2: '', heading3: '', text3: '', image: '' });
  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState([]);
  const [coursesLoading, setCoursesLoading] = useState(true);
  const [sdServices, setSdServices] = useState([]);
  const [ctServices, setCtServices] = useState([]);
  const [servicesLoading, setServicesLoading] = useState(true);

  useEffect(() => {
    fetch(`${BASE_URL}/api/pages/home`)
      .then((res) => res.json())
      .then((d) => {
        setData({
          heading: d.heading,
          text: d.text,
          heading2: d.heading2,
          text2: d.text2,
          heading3: d.heading3,
          text3: d.text3,
          image: d.image
        });
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);


  useEffect(() => {
    setServicesLoading(true);
    Promise.all([
      fetch(`${BASE_URL}/api/software-development-services`).then(res => res.json()).catch(() => []),
      fetch(`${BASE_URL}/api/corporate-training-services`).then(res => res.json()).catch(() => [])
    ]).then(([sd, ct]) => {
      setSdServices(Array.isArray(sd) ? sd : []);
      setCtServices(Array.isArray(ct) ? ct : []);
      setServicesLoading(false);
    });
  }, []);

  useEffect(() => {
    fetch(`${BASE_URL}/api/courses`)
      .then((res) => res.json())
      .then((coursesData) => {
        setCourses(coursesData);
        setCoursesLoading(false);
      })
      .catch(() => setCoursesLoading(false));
  }, []);

  if (loading) return <div className="container mt-5">Loading...</div>;

  return (
    <div className='mt-2 pb-4'>
      <SliderSection />

      <div className="container mt-4">
        <div className="row align-items-center flex-column flex-md-row">
          {data.image && (
            <div className="col-12 col-md-5 mb-3 mb-md-0 text-center text-md-start d-flex justify-content-center align-items-center">
              <img
                src={data.image}
                alt="Home"
                className="img-fluid"
                style={{
                  width: '100%',
                  maxWidth: 520,
                  minHeight: 200,
                  maxHeight: 500,
                  objectFit: 'cover',
                  borderRadius: 16,
                  boxShadow: '0 2px 16px rgba(0,0,0,0.08)'
                }}
              />
            </div>
          )}
          <div className={data.image ? "col-12 col-md-7 mt-3 mt-md-0" : "col-12"}>
            {data.heading && <h1 style={{ fontSize: '2rem', fontWeight: 600 }}>{data.heading}</h1>}
            {data.text && <div
              style={{
                whiteSpace: 'pre-wrap',
                fontSize: '0.89rem',
                lineHeight: 1.7
              }}>{data.text}</div>}
          </div>
        </div>

        {(data.heading2 || data.text2 || data.heading3 || data.text3) && (
          <div className="row mt-4 gy-4">
            <div className="col-12 col-md-6">
              {data.heading2 && <h3 style={{ fontSize: '1.2rem', fontWeight: 500 }}>{data.heading2}</h3>}
              {data.text2 && <div
                style={{
                  whiteSpace: 'pre-wrap',
                  fontSize: '0.89rem',
                  lineHeight: 1.6
                }}>{data.text2}</div>}
            </div>
            <div className="col-12 col-md-6">
              {data.heading3 && <h3 style={{ fontSize: '1.2rem', fontWeight: 500 }}>{data.heading3}</h3>}
              {data.text3 && <div style={{ whiteSpace: 'pre-wrap', fontSize: '1rem', lineHeight: 1.6 }}>{data.text3}</div>}
            </div>
          </div>
        )}

        <h2 className="mt-5 mb-4 animated-gradient-text">Our Courses</h2>
        {coursesLoading ? (
          <div>Loading courses...</div>
        ) : (
          <>
            {courses.length === 0 && <div>No courses found.</div>}
            {courses.length > 0 && (
              <CourseSlider courses={courses} visible={4} />
            )}
          </>
        )}
        <h2 className="mt-5 mb-4 animated-gradient-text">Corporate Training</h2>
        {servicesLoading ? (
          <div>Loading services...</div>
        ) : (
          <>
            {ctServices.length === 0 && <div>No services found.</div>}
            {ctServices.length > 0 && (
              <CorporateTraining courses={ctServices.map(s => ({
                ...s,
                title: s.title || s.name,
                image: s.image && (s.image.startsWith('http') ? s.image : `${BASE_URL}${s.image}`),
                description: s.description
              }))} visible={3} />
            )}
          </>
        )}

        <h2 className="mt-5 mb-4 animated-gradient-text">Software Development</h2>
        {servicesLoading ? (
          <div>Loading services...</div>
        ) : (
          <>
            {sdServices.length === 0 && <div>No services found.</div>}
            {sdServices.length > 0 && (
              <SoftwareDevelopment courses={sdServices.map(s => ({
                ...s,
                title: s.title || s.name,
                image: s.image && (s.image.startsWith('http') ? s.image : `${BASE_URL}${s.image}`),
                description: s.description
              }))} visible={3} />
            )}
          </>
        )}
      </div>

    </div>
  );
}

export default Home;
