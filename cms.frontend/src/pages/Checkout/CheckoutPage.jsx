import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import Header from '../../components/common/Header';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import orderApi from '../../api/orderApi';
import userApi from '../../api/userApi';
import formatMoney from '../../utils/formatMoney';
import getImageUrl from '../../utils/imageHelper';

export const CheckoutPage = () => {
  const { user } = useAuth();
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  // Shipping form states
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [createdOrderId, setCreatedOrderId] = useState(null);
  const [error, setError] = useState(null);

  // Pre-fill user profile if logged in
  useEffect(() => {
    if (user) {
      setFullName(user.fullName || '');
      setEmail(user.email || '');
      
      // Fetch full profile detail from api to get phone & address
      userApi.getProfile(user.id)
        .then((data) => {
          if (data) {
            setPhone(data.phone || '');
            setAddress(data.address || '');
          }
        })
        .catch(err => console.warn('Could not fetch detailed profile for pre-filling:', err));
    }
  }, [user]);

  // Redirect if cart is empty
  useEffect(() => {
    if (cartItems.length === 0 && !orderSuccess) {
      navigate('/cart');
    }
  }, [cartItems, navigate, orderSuccess]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      setError('Vui lòng đăng nhập trước khi tiến hành thanh toán.');
      return;
    }

    if (!fullName || !email || !phone || !address) {
      setError('Vui lòng điền đầy đủ các thông tin giao hàng bắt buộc.');
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      // DTO expects customerId and notes
      // We will append shipping details to notes so that administrator can read it in the database!
      const formattedNotes = `
Người nhận: ${fullName}
SĐT: ${phone}
Địa chỉ: ${address}
Email: ${email}
Ghi chú khách: ${notes || 'Không có'}
Sản phẩm mua: ${cartItems.map(i => `${i.name} (SL: ${i.quantity})`).join(', ')}
      `.trim();

      const orderData = {
        customerId: user.id,
        notes: formattedNotes
      };

      const response = await orderApi.createOrder(orderData);
      
      // response structure: { message, orderId }
      if (response && response.orderId) {
        setCreatedOrderId(response.orderId);
        setOrderSuccess(true);
        clearCart();
      } else {
        setError('Có lỗi xảy ra khi gửi đơn hàng lên máy chủ.');
      }
    } catch (err) {
      console.error('Order submission error:', err);
      setError(err.message || 'Lỗi kết nối máy chủ khi tạo đơn hàng.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!user) {
    return (
      <div className="comic-layout">
        <div className="comic-sidebar"></div>
        <div className="main-content-wrapper">
          <Header />
          <Navbar />
          <div className="container py-5 text-center">
            <div className="bg-white border p-5 shadow-sm mx-auto" style={{ maxWidth: '600px', borderRadius: '0' }}>
              <i className="fa-solid fa-lock fa-3x text-muted mb-3" style={{ opacity: 0.5 }}></i>
              <h4 className="text-secondary font-weight-bold">Yêu cầu đăng nhập</h4>
              <p className="text-muted mb-4">Bạn cần đăng nhập bằng tài khoản thành viên để tiến hành thanh toán và quản lý đơn hàng.</p>
              <div className="d-flex justify-content-center gap-3">
                <Link to="/login?redirect=checkout" className="btn btn-smash mr-2">
                  ĐĂNG NHẬP
                </Link>
                <Link to="/register?redirect=checkout" className="btn btn-outline-dark" style={{ borderRadius: '0' }}>
                  ĐĂNG KÝ MỚI
                </Link>
              </div>
            </div>
          </div>
          <Footer />
        </div>
      </div>
    );
  }

  if (orderSuccess) {
    return (
      <div className="comic-layout">
        <div className="comic-sidebar"></div>
        <div className="main-content-wrapper">
          <Header />
          <Navbar />
          <div className="container py-5 text-center">
            <div className="bg-white border p-5 shadow-sm mx-auto animate-fade" style={{ maxWidth: '600px', borderRadius: '0' }}>
              <i className="fa-solid fa-circle-check fa-4x text-success mb-3"></i>
              <h3 className="font-weight-extrabold text-uppercase text-dark mb-2">ĐẶT HÀNG THÀNH CÔNG!</h3>
              <p className="text-muted mb-4" style={{ fontSize: '15px' }}>
                Cảm ơn bạn đã mua sắm tại <strong>Smash Comics</strong>. Đơn hàng của bạn đã được chuyển đến bộ phận xử lý hệ thống.
              </p>
              <div className="bg-light p-3 border mb-4 text-left" style={{ fontSize: '14px', borderRadius: '0' }}>
                <p className="mb-2"><strong>Mã đơn hàng:</strong> #{createdOrderId}</p>
                <p className="mb-2"><strong>Trạng thái:</strong> Chờ phê duyệt</p>
                <p className="mb-0"><strong>Thời gian đặt:</strong> Vừa xong</p>
              </div>
              <div className="d-flex justify-content-center gap-3">
                <Link to="/shop" className="btn btn-smash mr-2">
                  TIẾP TỤC MUA SẮM
                </Link>
                <Link to="/profile" className="btn btn-outline-dark" style={{ borderRadius: '0' }}>
                  XEM ĐƠN HÀNG
                </Link>
              </div>
            </div>
          </div>
          <Footer />
        </div>
      </div>
    );
  }

  return (
    <div className="comic-layout">
      {/* Sidebar */}
      <div className="comic-sidebar"></div>

      {/* Main Content */}
      <div className="main-content-wrapper">
        <Header />
        <Navbar />

        <div className="container py-5">
          <h2 className="mb-4 text-uppercase font-weight-extrabold text-dark" style={{ letterSpacing: '0.5px' }}>
            Thanh Toán Đơn Hàng
          </h2>

          {error && (
            <div className="alert alert-danger p-3 mb-4" style={{ borderRadius: '0' }}>
              <i className="fa-solid fa-triangle-exclamation mr-2"></i> {error}
            </div>
          )}

          <div className="row">
            {/* Left: Billing details Form */}
            <div className="col-12 col-lg-7 mb-4">
              <div className="bg-white border p-4 shadow-sm" style={{ borderRadius: '0' }}>
                <h4 className="font-weight-extrabold text-uppercase pb-2 border-bottom mb-4 text-dark" style={{ fontSize: '16px', letterSpacing: '0.5px' }}>
                  Thông tin giao hàng
                </h4>

                <form onSubmit={handleSubmit}>
                  <div className="form-group mb-3">
                    <label className="font-weight-bold text-secondary text-uppercase" style={{ fontSize: '11px' }}>Họ và tên người nhận <span className="text-danger">*</span></label>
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

                  <div className="row">
                    <div className="col-12 col-md-6 form-group mb-3">
                      <label className="font-weight-bold text-secondary text-uppercase" style={{ fontSize: '11px' }}>Số điện thoại liên hệ <span className="text-danger">*</span></label>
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
                    <div className="col-12 col-md-6 form-group mb-3">
                      <label className="font-weight-bold text-secondary text-uppercase" style={{ fontSize: '11px' }}>Địa chỉ Email nhận hóa đơn <span className="text-danger">*</span></label>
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
                  </div>

                  <div className="form-group mb-3">
                    <label className="font-weight-bold text-secondary text-uppercase" style={{ fontSize: '11px' }}>Địa chỉ nhận hàng <span className="text-danger">*</span></label>
                    <input
                      type="text"
                      className="form-control"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Số nhà, tên đường, phường/xã, quận/huyện..."
                      required
                      style={{ borderRadius: '0' }}
                    />
                  </div>

                  <div className="form-group mb-4">
                    <label className="font-weight-bold text-secondary text-uppercase" style={{ fontSize: '11px' }}>Ghi chú đơn hàng (không bắt buộc)</label>
                    <textarea
                      className="form-control"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Ghi chú về thời gian giao hàng, chỉ dẫn địa điểm..."
                      rows="3"
                      style={{ borderRadius: '0' }}
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn btn-smash w-100 py-3"
                    style={{ fontSize: '14px' }}
                  >
                    {submitting ? (
                      <>
                        <span className="spinner-border spinner-border-sm mr-2" role="status" aria-hidden="true"></span>
                        ĐANG XỬ LÝ ĐƠN HÀNG...
                      </>
                    ) : (
                      'XÁC NHẬN ĐẶT HÀNG'
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Right: Order items summary */}
            <div className="col-12 col-lg-5">
              <div className="bg-white border p-3 shadow-sm mb-4" style={{ borderRadius: '0' }}>
                <h4 className="font-weight-extrabold text-uppercase pb-2 border-bottom mb-3 text-dark" style={{ fontSize: '16px', letterSpacing: '0.5px' }}>
                  Giỏ hàng của bạn
                </h4>

                <div className="checkout-items-list mb-3" style={{ maxHeight: '350px', overflowY: 'auto' }}>
                  {cartItems.map((item) => (
                    <div className="d-flex justify-content-between align-items-center mb-3 pb-3 border-bottom" key={item.id}>
                      <div className="d-flex align-items-center">
                        <img
                          src={getImageUrl(item.imageUrl)}
                          alt={item.name}
                          style={{ width: '45px', height: '60px', objectFit: 'cover' }}
                          className="border mr-2"
                        />
                        <div>
                          <span className="font-weight-bold d-block text-truncate text-dark" style={{ fontSize: '13px', maxWidth: '180px' }}>
                            {item.name}
                          </span>
                          <span className="text-muted" style={{ fontSize: '11px' }}>SL: {item.quantity} x {formatMoney(item.price)}</span>
                        </div>
                      </div>
                      <span className="font-weight-bold text-dark" style={{ fontSize: '13px' }}>
                        {formatMoney(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="d-flex justify-content-between align-items-center my-2" style={{ fontSize: '13px' }}>
                  <span className="text-secondary">Tạm tính:</span>
                  <span className="font-weight-bold text-dark">{formatMoney(cartTotal)}</span>
                </div>
                <div className="d-flex justify-content-between align-items-center mb-3" style={{ fontSize: '13px' }}>
                  <span className="text-secondary">Phí vận chuyển:</span>
                  <span className="font-weight-bold text-success">Miễn phí</span>
                </div>

                <div className="d-flex justify-content-between align-items-center border-top pt-3">
                  <span className="font-weight-bold text-dark" style={{ fontSize: '15px' }}>Tổng thanh toán:</span>
                  <span className="font-weight-bold text-danger" style={{ fontSize: '20px' }}>{formatMoney(cartTotal)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </div>
  );
};

export default CheckoutPage;
