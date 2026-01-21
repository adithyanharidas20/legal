import { useEffect, useState } from 'react';

export default function HeroCarousel({ slides }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(id);
  }, [slides.length]);

  return (
    <div className="container-fluid p-0">
      <div className="hero-carousel position-relative overflow-hidden">
        {slides.map((slide, idx) => (
          <div
            key={slide.title}
            className={`hero-slide ${idx === active ? 'active' : ''}`}
            style={{ backgroundImage: `url(${slide.image})` }}
            aria-hidden={idx !== active}
          >
            <div className="carousel-caption d-flex flex-column align-items-start justify-content-center h-100 text-left">
              <p className="text-primary text-capitalize mb-2 lead">{slide.subtitle}</p>
              <h2 className="display-3 font-weight-bold text-white text-capitalize">{slide.title}</h2>
              <a href={slide.ctaHref} className="btn btn-lg btn-outline-light mt-4 py-md-3 px-md-5">
                {slide.ctaLabel}
              </a>
            </div>
          </div>
        ))}
        <div className="hero-dots">
          {slides.map((slide, idx) => (
            <button
              key={slide.title}
              className={`dot ${idx === active ? 'active' : ''}`}
              onClick={() => setActive(idx)}
              aria-label={`View slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

