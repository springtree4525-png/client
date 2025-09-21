import React, { useEffect, useState } from 'react';
import Footer from '../../components/common/Footer';
const BASE_URL = process.env.REACT_APP_API_URL;

function SoftwareDevelopment() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${BASE_URL}/api/software-development-services`)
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
      <div className="container mt-5 p-4">
        <div className="row g-4 justify-content-center">
          <h2>Our Software Development Services</h2>
          {services.map(service => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex" key={service._id}>
              <div className="card shadow-sm w-100">
                {service.image && (
                  <img
                    src={service.image.startsWith('http') ? service.image : `${BASE_URL}${service.image}`}
                    alt={service.title}
                    className="card-img-top img-fluid"
                    style={{ objectFit: 'cover', maxHeight: 200 }}
                  />
                )}
                <div className="card-body">
                  <h5 className="card-title">{service.title}</h5>
                  <p className="card-text" style={{ fontSize: '0.75rem' }}>{service.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default SoftwareDevelopment;
