import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Header from '../../components/common/Header';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import Loading from '../../components/common/Loading';
import userApi from '../../api/userApi';
import orderApi from '../../api/orderApi';
import formatDate from '../../utils/formatDate';
import formatMoney from '../../utils/formatMoney';

export const Profile = () => {
  const { user, updateLocalUser } = useAuth();
  const navigate = useNavigate();

  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Edit fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');

  const [updating, setUpdating] = useState(false);
  const [updateSuccess, setUpdateSuccess] = useState(false);

  // Selected order details modal/display state
  const [selectedOrderDetails, setSelectedOrderDetails] = useState(null);
  const [loadingOrderDetails, setLoadingOrderDetails] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    setLoading(true);
    userApi.getProfile(user.id)
      .then((data) => {
        if (data) {
          setProfileData(data);
          setFullName(data.fullName || '');
          setEmail(data.email || '');
          setPhone(data.phone || '');
          setAddress(data.address || '');
          setPassword(data.password || '');
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load profile:', err);
        setError(err.message || 'Lỗi kết nối máy chủ khi lấy thông tin tài khoản.');
        setLoading(false);
      });
  }, [user, navigate]);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    if (!fullName || !email || !password) {
      setError('Vui lòng điền đầy đủ các thông tin bắt buộc.');
      return;
    }

    setUpdating(true);
    setUpdateSuccess(false);
    setError(null);

    try {
      const response = await userApi.updateProfile(user.id, {
        fullName,
        email,
        phone,
        address,
        password
      });

      if (response) {
        setUpdateSuccess(true);
        // Update local auth context info
        updateLocalUser({
          id: user.id,
          fullName,
          email
        });
      }
    } catch (err) {
      console.error('Failed to update profile:', err);
      setError(err.message || 'Lỗi xảy ra khi cập nhật thông tin.');
    } finally {
      setUpdating(false);
    }
  };

  const handleViewOrderDetails = async (orderId) => {
    setSelectedOrderDetails(null);
    setLoadingOrderDetails(true);
    try {
      const details = await orderApi.getOrderDetails(orderId);
      if (details) {
        setSelectedOrderDetails(details);
      }
    } catch (err) {
      console.error('Failed to load order details:', err);
      alert('Không thể tải chi tiết hóa đơn: ' + (err.message || 'Lỗi kết nối'));
    } finally {
      setLoadingOrderDetails(false);
    }
  };

  const getOrderStatusText = (status) => {
    switch (status) {
      case 0: return 'Chờ phê duyệt';
      case 1: return 'Đang vận chuyển';
      case 2: return 'Đã hoàn thành';
      default: return 'Không xác định';
    }
  };

  const getOrderStatusBadgeClass = (status) => {
    switch (status) {
      case 0: return 'badge-warning';
      case 1: return 'badge-info';
      case 2: return 'badge-success';
      default: return 'badge-secondary';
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
          <h2 className="mb-4 text-uppercase font-weight-extrabold text-dark" style={{ letterSpacing: '0.5px' }}>
            Trang cá nhân của bạn
          </h2>

          {loading ? (
            <Loading />
          ) : (
            <div className="row">
              {/* Left Column: Account Details Editing */}
              <div className="col-12 col-lg-5 mb-4">
                <div className="bg-white border p-4 shadow-sm" style={{ borderRadius: '0' }}>
                  <h4 className="font-weight-extrabold text-uppercase pb-2 border-bottom mb-4 text-dark" style={{ fontSize: '16px', letterSpacing: '0.5px' }}>
                    Thông tin tài khoản
                  </h4>

                  {updateSuccess && (
                    <div className="alert alert-success p-2 mb-3" style={{ borderRadius: '0', fontSize: '13px' }}>
                      <i className="fa-solid fa-circle-check mr-1"></i> Cập nhật thông tin thành công!
                    </div>
                  )}

                  {error && (
                    <div className="alert alert-danger p-2 mb-3" style={{ borderRadius: '0', fontSize: '13px' }}>
                      <i className="fa-solid fa-triangle-exclamation mr-1"></i> {error}
                    </div>
                  )}

                  <form onSubmit={handleUpdateProfile}>
                    <div className="form-group mb-3">
                      <label className="font-weight-bold text-secondary text-uppercase" style={{ fontSize: '11px' }}>Họ và tên <span className="text-danger">*</span></label>
                      <input
                        type="text"
                        className="form-control"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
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
                        required
                        style={{ borderRadius: '0' }}
                      />
                    </div>

                    <div className="form-group mb-3">
                      <label className="font-weight-bold text-secondary text-uppercase" style={{ fontSize: '11px' }}>Số điện thoại</label>
                      <input
                        type="tel"
                        className="form-control"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        style={{ borderRadius: '0' }}
                      />
                    </div>

                    <div className="form-group mb-3">
                      <label className="font-weight-bold text-secondary text-uppercase" style={{ fontSize: '11px' }}>Địa chỉ giao hàng</label>
                      <input
                        type="text"
                        className="form-control"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        style={{ borderRadius: '0' }}
                      />
                    </div>

                    <div className="form-group mb-4">
                      <label className="font-weight-bold text-secondary text-uppercase" style={{ fontSize: '11px' }}>Mật khẩu đăng nhập <span className="text-danger">*</span></label>
                      <input
                        type="password"
                        className="form-control"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        style={{ borderRadius: '0' }}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={updating}
                      className="btn btn-smash w-100 py-3"
                      style={{ fontSize: '14px' }}
                    >
                      {updating ? 'ĐANG LƯU THAY ĐỔI...' : 'CẬP NHẬT THÔNG TIN'}
                    </button>
                  </form>
                </div>
              </div>

              {/* Right Column: Order History list */}
              <div className="col-12 col-lg-7">
                <div className="bg-white border p-4 shadow-sm" style={{ borderRadius: '0' }}>
                  <h4 className="font-weight-extrabold text-uppercase pb-2 border-bottom mb-4 text-dark" style={{ fontSize: '16px', letterSpacing: '0.5px' }}>
                    Lịch sử đặt hàng
                  </h4>

                  {!profileData || !profileData.orders || profileData.orders.length === 0 ? (
                    <div className="text-center py-4 text-muted border bg-light">Bạn chưa thực hiện đơn đặt hàng nào.</div>
                  ) : (
                    <div className="table-responsive">
                      <table className="table table-hover align-middle">
                        <thead>
                          <tr className="text-uppercase text-secondary font-weight-bold" style={{ fontSize: '11px' }}>
                            <th scope="col">Mã Đơn</th>
                            <th scope="col">Ngày đặt</th>
                            <th scope="col">Trạng thái</th>
                            <th scope="col" className="text-center">Chi tiết</th>
                          </tr>
                        </thead>
                        <tbody>
                          {profileData.orders.map((ord) => (
                            <tr key={ord.id}>
                              <td className="align-middle font-weight-bold text-dark">#{ord.id}</td>
                              <td className="align-middle text-muted">{formatDate(ord.orderDate)}</td>
                              <td className="align-middle">
                                <span className={`badge px-2 py-1 ${getOrderStatusBadgeClass(ord.status)}`}>
                                  {getOrderStatusText(ord.status)}
                                </span>
                              </td>
                              <td className="align-middle text-center">
                                <button
                                  onClick={() => handleViewOrderDetails(ord.id)}
                                  className="btn btn-sm btn-outline-dark"
                                  style={{ borderRadius: '0', fontSize: '12px' }}
                                >
                                  Xem
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Section: Displaying Selected Order Details */}
                  {loadingOrderDetails && (
                    <div className="text-center py-3 border-top mt-4">
                      <div className="spinner-border spinner-border-sm text-dark" role="status"></div>
                    </div>
                  )}

                  {selectedOrderDetails && (
                    <div className="bg-light p-3 border mt-4 animate-fade" style={{ borderRadius: '0' }}>
                      <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
                        <h5 className="m-0 font-weight-extrabold text-uppercase text-dark" style={{ fontSize: '14px' }}>
                          Chi tiết Đơn hàng #{selectedOrderDetails.id}
                        </h5>
                        <button
                          onClick={() => setSelectedOrderDetails(null)}
                          className="btn btn-sm btn-link text-danger p-0"
                        >
                          Đóng
                        </button>
                      </div>

                      <p className="mb-1 text-muted" style={{ fontSize: '12px' }}><strong>Người nhận:</strong> {selectedOrderDetails.receiverName}</p>
                      <p className="mb-3 text-muted" style={{ fontSize: '12px' }}><strong>Ngày đặt:</strong> {selectedOrderDetails.orderDate}</p>

                      <div className="checkout-items-list mb-3">
                        {selectedOrderDetails.products && selectedOrderDetails.products.map((p, idx) => (
                          <div className="d-flex justify-content-between align-items-center mb-2" key={idx} style={{ fontSize: '13px' }}>
                            <span className="text-dark">
                              {p.name} <span className="text-muted">x{p.quantity}</span>
                            </span>
                            <span className="font-weight-bold text-dark">{formatMoney(p.price * p.quantity)}</span>
                          </div>
                        ))}
                      </div>

                      <div className="d-flex justify-content-between align-items-center border-top pt-2">
                        <span className="font-weight-bold text-dark" style={{ fontSize: '14px' }}>Tổng thanh toán:</span>
                        <span className="font-weight-bold text-danger" style={{ fontSize: '16px' }}>{formatMoney(selectedOrderDetails.totalPrice)}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        <Footer />
      </div>
    </div>
  );
};

export default Profile;
