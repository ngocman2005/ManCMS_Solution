import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/common/Header';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

export const NotFound = () => {
  return (
    <div className="comic-layout">
      <div className="comic-sidebar"></div>
      <div className="main-content-wrapper">
        <Header />
        <Navbar />
        <div className="container text-center py-5 my-5">
          <img
            src="https://cdn-icons-png.flaticon.com/512/580/580185.png"
            alt="404"
            className="mb-4 animate-slide-up"
            style={{ width: '120px', opacity: 0.6 }}
          />
          <h2 className="font-weight-extrabold text-secondary text-uppercase animate-slide-up">404 - KHÔNG TÌM THẤY TRANG</h2>
          <p className="text-muted animate-slide-up mb-4">Đường dẫn bạn truy cập không tồn tại trên hệ thống Smash Comics.</p>
          <div className="animate-slide-up">
            <Link to="/" className="btn btn-smash px-4 py-2">
              Quay lại Trang Chủ
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default NotFound;
