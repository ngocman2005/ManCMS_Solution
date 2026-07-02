import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import ClientLayout from '../../layouts/ClientLayout';
import userApi from '../../api/userApi';
import Loading from '../../components/common/Loading';
import formatDate from '../../utils/formatDate';

export const OrderPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    setLoading(true);
    userApi.getProfile(user.id)
      .then((data) => {
        if (data && data.orders) {
          setOrders(data.orders);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load orders list:', err);
        setError('Không thể tải lịch sử đơn hàng.');
        setLoading(false);
      });
  }, [user, navigate]);

  return (
    <ClientLayout>
      <div className="container py-5">
        <h2 className="mb-4 text-uppercase font-weight-extrabold text-dark" style={{ letterSpacing: '0.5px' }}>
          Đơn hàng của bạn
        </h2>

        {loading ? (
          <Loading />
        ) : error ? (
          <div className="alert alert-danger">{error}</div>
        ) : orders.length === 0 ? (
          <div className="text-center py-5 border bg-white">
            <i className="fa-solid fa-receipt fa-3x text-muted mb-3" style={{ opacity: 0.5 }}></i>
            <h4>Bạn chưa có đơn đặt hàng nào</h4>
            <Link to="/shop" className="btn btn-smash mt-3">MUA SẮM NGAY</Link>
          </div>
        ) : (
          <div className="bg-white border p-4 shadow-sm" style={{ borderRadius: '0' }}>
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
                  {orders.map((ord) => (
                    <tr key={ord.id}>
                      <td className="align-middle font-weight-bold text-dark">#{ord.id}</td>
                      <td className="align-middle text-muted">{formatDate(ord.orderDate)}</td>
                      <td className="align-middle">
                        <span className="badge px-2 py-1 badge-info">
                          {ord.status === 0 ? 'Chờ phê duyệt' : ord.status === 1 ? 'Đang giao' : 'Đã hoàn thành'}
                        </span>
                      </td>
                      <td className="align-middle text-center">
                        <Link to={`/orders/${ord.id}`} className="btn btn-sm btn-outline-dark" style={{ borderRadius: '0' }}>
                          Xem chi tiết
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </ClientLayout>
  );
};

export default OrderPage;
