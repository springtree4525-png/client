import React, { useEffect, useState, useRef } from 'react';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function SliderSection() {
  const [sliders, setSliders] = useState([]);
  const [loading, setLoading] = useState(true);
  const carouselRef = useRef(null);

  useEffect(() => {
    fetch(`${BASE_URL}/api/sliders`)
      .then(res => res.json())
      .then(data => {
        setSliders(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (sliders.length > 1 && window.bootstrap && carouselRef.current) {
      if (window.bootstrap.Carousel.getInstance(carouselRef.current)) {
        window.bootstrap.Carousel.getInstance(carouselRef.current).dispose();
      }
      const carousel = new window.bootstrap.Carousel(carouselRef.current, { interval: 3000, ride: 'carousel', pause: false });
      carousel.cycle();
    }
  }, [sliders]);

  if (loading) return <div className="my-5">Loading slider...</div>;
  if (!sliders.length) return null;

  return (
    <div id="mainSlider" className="carousel slide mb-5" data-bs-ride="carousel" data-bs-interval="3000" ref={carouselRef}>
      <div className="carousel-inner">
        {sliders.map((slide, idx) => (
          <div className={`carousel-item${idx === 0 ? ' active' : ''}`} key={slide._id}>
            <img
              src={(
                slide.image && slide.image.startsWith('/uploads/')
                  ? `${BASE_URL}${slide.image}`
                  : (slide.image || '/default-image.jpg')
              )}
              className="d-block w-100"
              alt={slide.heading}
              style={{ maxHeight: 600, objectFit: 'cover' }}
            />
            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-3">
              <h3>{slide.heading}</h3>
              <p>{slide.text}</p>
              {slide.buttonText && <a href={slide.buttonLink} className="btn btn-primary">{slide.buttonText}</a>}
            </div>
          </div>
        ))}
      </div>
      {sliders.length > 1 && (
        <>
          <button className="carousel-control-prev" type="button" data-bs-target="#mainSlider" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#mainSlider" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </>
      )}
    </div>
  );
}

export default SliderSection;
