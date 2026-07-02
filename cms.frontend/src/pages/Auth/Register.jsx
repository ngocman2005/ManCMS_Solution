import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Header from '../../components/common/Header';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';

export const Register = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Parse redirect query parameter
  const params = new URLSearchParams(location.search);
  const redirect = params.get('redirect') || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!fullName || !email || !password || !phone || !address) {
      setError('Vui lòng điền đầy đủ tất cả thông tin.');
      return;
    }

    setSubmitting(true);
    setError(null);

    const result = await register(fullName, email, password, phone, address);
    setSubmitting(false);

    if (result.success) {
      navigate(redirect);
    } else {
      setError(result.message || 'Có lỗi xảy ra trong quá trình đăng ký.');
    }
  };

  return (
    <div className="comic-layout">
      {/* Sidebar */}
      <div className="comic-sidebar"></div>

      {/* Main Content */}
      <div className="main-content-wrapper">
        <Header />
        <Navbar />

        <div className="container py-5">
          <div className="bg-white border p-4 p-md-5 shadow-sm mx-auto animate-fade" style={{ maxWidth: '520px', borderRadius: '0' }}>
            <h3 className="font-weight-extrabold text-uppercase text-center text-dark mb-4" style={{ letterSpacing: '0.5px' }}>
              Đăng Ký Tài Khoản Khách
            </h3>

            {error && (
              <div className="alert alert-danger p-2 mb-3" style={{ borderRadius: '0', fontSize: '13px' }}>
                <i className="fa-solid fa-triangle-exclamation mr-1"></i> {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group mb-3">
                <label className="font-weight-bold text-secondary text-uppercase" style={{ fontSize: '11px' }}>Họ và tên <span className="text-danger">*</span></label>
                <input
                  type="text"
                  className="form-control"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Nhập họ và tên..."
                  required
                  style={{ borderRadius: '0' }}
                />
              </div>

              <div className="form-group mb-3">
                <label className="font-weight-bold text-secondary text-uppercase" style={{ fontSize: '11px' }}>Địa chỉ Email <span className="text-danger">*</span></label>
                <input
                  type="email"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Nhập địa chỉ email..."
                  required
                  style={{ borderRadius: '0' }}
                />
              </div>

              <div className="form-group mb-3">
                <label className="font-weight-bold text-secondary text-uppercase" style={{ fontSize: '11px' }}>Mật khẩu <span className="text-danger">*</span></label>
                <input
                  type="password"
                  className="form-control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Nhập mật khẩu..."
                  required
                  style={{ borderRadius: '0' }}
                />
              </div>

              <div className="form-group mb-3">
                <label className="font-weight-bold text-secondary text-uppercase" style={{ fontSize: '11px' }}>Số điện thoại <span className="text-danger">*</span></label>
                <input
                  type="tel"
                  className="form-control"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Nhập số điện thoại..."
                  required
                  style={{ borderRadius: '0' }}
                />
              </div>

              <div className="form-group mb-4">
                <label className="font-weight-bold text-secondary text-uppercase" style={{ fontSize: '11px' }}>Địa chỉ giao hàng <span className="text-danger">*</span></label>
                <input
                  type="text"
                  className="form-control"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Nhập địa chỉ nhà cụ thể..."
                  required
                  style={{ borderRadius: '0' }}
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn btn-smash w-100 py-3 mb-3"
                style={{ fontSize: '14px' }}
              >
                {submitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm mr-2" role="status" aria-hidden="true"></span>
                    ĐANG ĐĂNG KÝ...
                  </>
                ) : (
                  'ĐĂNG KÝ'
                )}
              </button>
            </form>

            <div className="text-center mt-3" style={{ fontSize: '13px' }}>
              <span className="text-muted">Bạn đã có tài khoản? </span>
              <Link to={`/login?redirect=${encodeURIComponent(redirect)}`} className="text-dark font-weight-bold">
                Đăng nhập
              </Link>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </div>
  );
};

export default Register;
