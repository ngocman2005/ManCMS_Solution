import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import '../../styles/header.css';

export const Header = () => {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="site-header py-3 px-4 bg-white border-bottom">
      <div className="container-fluid d-flex justify-content-between align-items-center">
        {/* Left Side: Brand Logo & Tagline */}
        <div className="brand-logo-area">
          <Link to="/" className="text-decoration-none text-dark">
            <h1 className="brand-title m-0 p-0 text-uppercase">Shop the thao</h1>
            
          </Link>
        </div>

        {/* Right Side: Utilities, User Profile & Cart Badge */}
        <div className="header-utilities d-flex align-items-center gap-4">
          <div className="nav-info-links d-none d-md-flex align-items-center gap-3 mr-3 text-uppercase text-secondary font-weight-bold" style={{ fontSize: '12px', letterSpacing: '0.5px' }}>
            <span className="cursor-pointer hover-text-primary mr-3">Find Our Locations</span>
            <span className="cursor-pointer hover-text-primary">About Us</span>
          </div>

          <div className="auth-and-cart d-flex align-items-center gap-3">
            {user ? (
              <div className="user-profile-menu d-flex align-items-center">
                <span className="user-welcome mr-2 font-weight-bold text-dark" style={{ fontSize: '14px' }}>
                  Hi, {user.fullName}
                </span>
                <Link to="/profile" className="btn btn-sm btn-outline-dark mr-2" style={{ borderRadius: '0', fontSize: '12px' }}>
                  Tài khoản
                </Link>
                <button onClick={handleLogout} className="btn btn-sm btn-dark" style={{ borderRadius: '0', fontSize: '12px' }}>
                  Đăng xuất
                </button>
              </div>
            ) : (
              <div className="auth-links mr-3" style={{ fontSize: '13px', fontWeight: 'bold' }}>
                <Link to="/login" className="text-dark text-uppercase mr-3 text-decoration-none hover-text-primary">Đăng Nhập</Link>
                <Link to="/register" className="text-dark text-uppercase text-decoration-none hover-text-primary">Đăng Ký</Link>
              </div>
            )}

            {/* Cart Icon */}
            <Link to="/cart" className="cart-badge-container position-relative p-2 text-dark text-decoration-none">
              <i className="fa-solid fa-shopping-cart fa-lg"></i>
              {cartCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-circle bg-danger text-white cart-badge-count">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
