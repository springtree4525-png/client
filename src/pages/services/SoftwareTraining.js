import React, { useEffect, useState } from 'react';
import Footer from '../../components/common/Footer';
const BASE_URL = process.env.REACT_APP_API_URL;

function SoftwareTraining() {
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${BASE_URL}/api/services?name=Software Training`)
      .then(res => res.json())
      .then(data => {
        setService(Array.isArray(data) ? data.find(s => s.name === 'Software Training') : data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="container mt-5">Loading...</div>;
  if (!service) return <div className="container mt-5">No details found.</div>;

  return (
    <>
      <div className="container mt-5 pb-lg-4">
        <h2>{service.name}</h2>
        <div>{service.description}</div>
        {service.image && <img src={service.image} alt={service.name} className="img-fluid mt-3" style={{maxWidth:400}} />}
      </div>
      <Footer />
    </>
  );
}

export default SoftwareTraining;
