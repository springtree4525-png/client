import React, { useEffect, useState } from 'react';
import Footer from '../../components/common/Footer';
const BASE_URL = process.env.REACT_APP_API_URL;

function CorporateTraining() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${BASE_URL}/api/corporate-training-services`)
      .then(res => res.json())
      .then(data => {
        setServices(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="container mt-5">Loading...</div>;
  if (!services.length) return <div className="container mt-5">No services found.</div>;

  return (
    <>
      <div className="container mt-5 pb-4">
        <div className="row g-4 justify-content-center">
          <h2>Our Corporate Training Services</h2>
          {services.map(service => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex" key={service._id}>
              <div className="card shadow-sm w-100">
                {service.image && (
                  <div style={{ width: '100%', aspectRatio: '4/3', overflow: 'hidden', borderTopLeftRadius: '0.5rem', borderTopRightRadius: '0.5rem' }}>
                    <img
                      src={service.image.startsWith('http') ? service.image : `${BASE_URL}${service.image}`}
                      alt={service.title || service.name}
                      className="card-img-top img-fluid"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', minHeight: 120, maxHeight: 240, display: 'block' }}
                    />
                  </div>
                )}
                <div className="card-body">
                  <h5 className="card-title">{service.title}</h5>
                  <p className="card-text"style={{ fontSize: '0.75rem' }}>{service.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default CorporateTraining;
