import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import bannerApi from '../../api/bannerApi';
import getImageUrl from '../../utils/imageHelper';

export const BannerSlider = () => {
  const [banners, setBanners] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;
    bannerApi.getAll()
      .then((data) => {
        if (isMounted) {
          if (data && data.length > 0) {
            setBanners(data);
          }
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error('Failed to fetch banners:', err);
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => { isMounted = false; };
  }, []);

  // Automatic slide cycle
  useEffect(() => {
    if (banners.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [banners]);

  if (loading) {
    return (
      <div className="hero-container d-flex align-items-center justify-content-center bg-light" style={{ height: '480px' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="sr-only">Loading...</span>
        </div>
      </div>
    );
  }

  // If database has no banners, do not display mock slides
  if (banners.length === 0) {
    return (
      <div className="hero-container d-flex align-items-center justify-content-center bg-light text-center" style={{ height: '240px', backgroundColor: 'var(--primary-color)' }}>
        <div className="text-white p-4">
          <h3 className="font-weight-bold text-uppercase">SMASH COMICS</h3>
          <p className="lead m-0 text-white-50" style={{ fontSize: '15px' }}>Chào mừng đến với cửa hàng Anime & Manga bản quyền!</p>
        </div>
      </div>
    );
  }

  const activeSlide = banners[currentSlide];

  // We only display the banner's main image on the background or right panel
  return (
    <div className="hero-container animate-fade">
      {/* Left side Promo */}
      <div className="hero-left">
        <div className="key-promotions">
          <h2 className="display-4 text-white font-weight-extrabold text-uppercase animate-slide-up mb-2" style={{ letterSpacing: '1px', fontWeight: '800' }}>
            {activeSlide.title}
          </h2>
          <p className="lead text-white animate-slide-up mb-4" style={{ fontSize: '18px', opacity: 0.9 }}>
            {activeSlide.description}
          </p>
          {activeSlide.linkUrl && (
            <div className="animate-slide-up">
              <button
                onClick={() => navigate(activeSlide.linkUrl)}
                className="btn btn-smash-light font-weight-bold"
              >
                SHOP NOW
              </button>
            </div>
          )}
        </div>

        {/* Carousel indicators */}
        {banners.length > 1 && (
          <div className="slider-indicators-smash d-flex gap-2 mt-5">
            {banners.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className="border-0 p-0"
                style={{
                  width: '12px',
                  height: '12px',
                  backgroundColor: currentSlide === index ? '#ffffff' : 'rgba(255, 255, 255, 0.4)',
                  cursor: 'pointer',
                  borderRadius: '0px'
                }}
                aria-label={`Slide ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Slanted Right side panel containing the Banner Image */}
      <div className="hero-right-container d-none d-lg-block">
        <div className="hero-right-slant"></div>
        <div className="hero-right-content p-0" style={{ overflow: 'hidden' }}>
          {activeSlide.imageUrl && (
            <img
              src={getImageUrl(activeSlide.imageUrl)}
              alt={activeSlide.title}
              className="animate-slide-up"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: 'skewX(12deg) scale(1.25)', // offset the parent slant rotation
                transformOrigin: 'center center'
              }}
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default BannerSlider;
