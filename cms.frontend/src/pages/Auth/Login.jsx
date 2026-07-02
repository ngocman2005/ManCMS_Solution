import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Header from '../../components/common/Header';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Parse redirect query parameter
  const params = new URLSearchParams(location.search);
  const redirect = params.get('redirect') || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Vui lòng nhập đầy đủ email và mật khẩu.');
      return;
    }

    setSubmitting(true);
    setError(null);

    const result = await login(email, password);
    setSubmitting(false);

    if (result.success) {
      navigate(redirect);
    } else {
      setError(result.message || 'Email hoặc mật khẩu không hợp lệ.');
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
          <div className="bg-white border p-4 p-md-5 shadow-sm mx-auto animate-fade" style={{ maxWidth: '480px', borderRadius: '0' }}>
            <h3 className="font-weight-extrabold text-uppercase text-center text-dark mb-4" style={{ letterSpacing: '0.5px' }}>
              Đăng Nhập Khách Hàng
            </h3>

            {error && (
              <div className="alert alert-danger p-2 mb-3" style={{ borderRadius: '0', fontSize: '13px' }}>
                <i className="fa-solid fa-triangle-exclamation mr-1"></i> {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group mb-3">
                <label className="font-weight-bold text-secondary text-uppercase" style={{ fontSize: '11px' }}>Địa chỉ Email</label>
                <input
                  type="email"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Nhập địa chỉ email của bạn..."
                  required
                  style={{ borderRadius: '0' }}
                />
              </div>

              <div className="form-group mb-4">
                <label className="font-weight-bold text-secondary text-uppercase" style={{ fontSize: '11px' }}>Mật khẩu</label>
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

              <button
                type="submit"
                disabled={submitting}
                className="btn btn-smash w-100 py-3 mb-3"
                style={{ fontSize: '14px' }}
              >
                {submitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm mr-2" role="status" aria-hidden="true"></span>
                    ĐANG ĐĂNG NHẬP...
                  </>
                ) : (
                  'ĐĂNG NHẬP'
                )}
              </button>
            </form>

            <div className="text-center mt-3" style={{ fontSize: '13px' }}>
              <span className="text-muted">Bạn chưa có tài khoản? </span>
              <Link to={`/register?redirect=${encodeURIComponent(redirect)}`} className="text-dark font-weight-bold">
                Đăng ký ngay
              </Link>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </div>
  );
};

export default Login;
