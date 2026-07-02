import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import categoryProductApi from '../../api/categoryProductApi';

export const Navbar = () => {
  const [categories, setCategories] = useState([]);
  const [activeCategoryId, setActiveCategoryId] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Helper function to translate category names to Vietnamese
  const translateCategoryName = (name) => {
    if (!name) return '';
    const upperName = name.toUpperCase().trim();
    switch (upperName) {
      case 'NEW ARRIVALS': return 'MỚI VỀ';
      case 'ACCESSORIES': return 'PHỤ KIỆN';
      case 'APPAREL': return 'THỜI TRANG';
      case 'COSA': return 'COSPLAY';
      case 'DVDS': return 'ĐĨA PHIM & NHẠC';
      case 'FIGURES': return 'MÔ HÌNH FIGURE';
      case 'MANGA': return 'TRUYỆN TRANH';
      case 'PLUSH': return 'THÚ BÔNG';
      case 'WALLSCROLLS': return 'TRANH TREO TƯỜNG';
      default: return name;
    }
  };

  useEffect(() => {
    let isMounted = true;
    categoryProductApi.getAll()
      .then((data) => {
        if (isMounted && data) {
          setCategories(data);
        }
      })
      .catch((err) => {
        console.error('Failed to load categories:', err);
      });
    return () => { isMounted = false; };
  }, []);

  // Update active category based on URL
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const catParam = params.get('category');
    if (location.pathname === '/shop' && catParam) {
      setActiveCategoryId(parseInt(catParam));
    } else if (location.pathname === '/') {
      setActiveCategoryId(-1); // "NEW ARRIVALS" or Home active
    } else {
      setActiveCategoryId(null);
    }
  }, [location]);

  const handleCategoryClick = (id) => {
    if (id === -1) {
      navigate('/');
    } else {
      navigate(`/shop?category=${id}`);
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom py-0">
      <div className="container-fluid justify-content-center">
        <button
          className="navbar-toggler my-2"
          type="button"
          data-toggle="collapse"
          data-target="#navbarCategories"
          aria-controls="navbarCategories"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-center" id="navbarCategories">
          <ul className="navbar-nav d-flex flex-row flex-wrap justify-content-center gap-3 px-3">
            {/* New Arrivals (represented as Home/All in navbar matching mockup image) */}
            <li className="nav-item">
              <button
                onClick={() => handleCategoryClick(-1)}
                className={`nav-link btn border-0 bg-transparent text-uppercase font-weight-bold px-3 py-3 position-relative ${
                  activeCategoryId === -1 ? 'text-dark' : 'text-muted'
                }`}
                style={{
                  fontSize: '11px',
                  letterSpacing: '1px',
                  fontWeight: '800',
                  outline: 'none',
                  cursor: 'pointer'
                }}
              >
                HÀNG MỚI VỀ
                {activeCategoryId === -1 && (
                  <span
                    className="position-absolute start-0 end-0 bottom-0 bg-primary"
                    style={{
                      height: '3px',
                      backgroundColor: 'var(--primary-color)',
                      bottom: '0',
                      left: '1rem',
                      right: '1rem',
                      display: 'block'
                    }}
                  />
                )}
              </button>
            </li>

            {/* Other categories fetched from database and translated to Vietnamese */}
            {categories && categories.map((cat) => (
              <li className="nav-item" key={cat.id}>
                <button
                  onClick={() => handleCategoryClick(cat.id)}
                  className={`nav-link btn border-0 bg-transparent text-uppercase font-weight-bold px-3 py-3 position-relative ${
                    activeCategoryId === cat.id ? 'text-dark' : 'text-muted'
                  }`}
                  style={{
                    fontSize: '11px',
                    letterSpacing: '1px',
                    fontWeight: '800',
                    outline: 'none',
                    cursor: 'pointer'
                  }}
                >
                  {translateCategoryName(cat.name)}
                  {activeCategoryId === cat.id && (
                    <span
                      className="position-absolute start-0 end-0 bottom-0"
                      style={{
                        height: '3px',
                        backgroundColor: 'var(--primary-color)',
                        bottom: '0',
                        left: '1rem',
                        right: '1rem',
                        display: 'block'
                      }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
