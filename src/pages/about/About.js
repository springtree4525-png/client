import React, { useEffect, useState } from 'react';
const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function About() {
  const [data, setData] = useState({ heading: '', text: '', heading2: '', text2: '', heading3: '', text3: '', image: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${BASE_URL}/api/pages/about`)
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

  if (loading) return <div className="container mt-5">Loading...</div>;

  return (
    <div className="container mt-5 pb-4">
      <div className="row align-items-center">
        {data.image && (
          <div className="col-md-5 mb-4 mb-md-0 text-center text-md-start">
            <img src={data.image} alt="About" className="img-fluid" style={{maxWidth:520, minHeight:320, maxHeight:400, objectFit:'cover'}} />
          </div>
        )}
        <div className={data.image ? "col-md-7" : "col-12"}>
          {data.heading && <h2>{data.heading}</h2>}
          {data.text && <div style={{ whiteSpace: 'pre-wrap' }}>{data.text}</div>}
        </div>
      </div>

      {(data.heading2 || data.text2 || data.heading3 || data.text3) && (
        <div className="row mt-5">
          <div className="col-md-6">
            {data.heading2 && <h3>{data.heading2}</h3>}
            {data.text2 && <div style={{ whiteSpace: 'pre-wrap' }}>{data.text2}</div>}
          </div>
          <div className="col-md-6">
            {data.heading3 && <h3>{data.heading3}</h3>}
            {data.text3 && <div style={{ whiteSpace: 'pre-wrap' }}>{data.text3}</div>}
          </div>
        </div>
      )}
    </div>
  );
}

export default About;
