import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ClientLayout from '../../layouts/ClientLayout';
import orderApi from '../../api/orderApi';
import Loading from '../../components/common/Loading';
import formatMoney from '../../utils/formatMoney';

export const OrderDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [orderDetails, setOrderDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    orderApi.getOrderDetails(id)
      .then((data) => {
        if (data) setOrderDetails(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load order details:', err);
        setError('Không thể tải chi tiết hóa đơn: ' + (err.message || 'Lỗi kết nối'));
        setLoading(false);
      });
  }, [id]);

  return (
    <ClientLayout>
      <div className="container py-5">
        <button onClick={() => navigate(-1)} className="btn btn-sm btn-outline-dark mb-4" style={{ borderRadius: '0' }}>
          <i className="fa-solid fa-chevron-left mr-2"></i> Quay lại
        </button>

        {loading ? (
          <Loading />
        ) : error ? (
          <div className="alert alert-danger">{error}</div>
        ) : !orderDetails ? (
          <div className="alert alert-warning">Không tìm thấy chi tiết hóa đơn.</div>
        ) : (
          <div className="bg-white border p-4 p-md-5 shadow-sm mx-auto" style={{ maxWidth: '800px', borderRadius: '0' }}>
            <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
              <h3 className="m-0 font-weight-extrabold text-uppercase text-dark" style={{ fontSize: '18px' }}>
                Hóa đơn chi tiết #{orderDetails.id}
              </h3>
              <span className="badge badge-info px-2 py-1 text-uppercase">Mới đặt</span>
            </div>

            <div className="row mb-4" style={{ fontSize: '14px' }}>
              <div className="col-12 col-md-6 mb-3 mb-md-0">
                <h5 className="font-weight-bold text-secondary text-uppercase mb-2" style={{ fontSize: '11px' }}>Thông tin người nhận</h5>
                <p className="mb-1"><strong>Khách hàng:</strong> {orderDetails.receiverName}</p>
                <p className="mb-0"><strong>Ngày tạo đơn:</strong> {orderDetails.orderDate}</p>
              </div>
              <div className="col-12 col-md-6">
                <h5 className="font-weight-bold text-secondary text-uppercase mb-2" style={{ fontSize: '11px' }}>Phương thức vận chuyển</h5>
                <p className="mb-1">Giao hàng nhanh tận nơi</p>
                <p className="mb-0 text-success"><strong>Cước phí:</strong> Miễn phí</p>
              </div>
            </div>

            <h5 className="font-weight-bold text-secondary text-uppercase pb-2 border-bottom mb-3" style={{ fontSize: '11px' }}>Danh sách sản phẩm</h5>
            <div className="checkout-items-list mb-4">
              {orderDetails.products && orderDetails.products.map((p, idx) => (
                <div className="d-flex justify-content-between align-items-center mb-2 pb-2 border-bottom" key={idx} style={{ fontSize: '14px' }}>
                  <span className="text-dark">
                    {p.name} <span className="text-muted">x{p.quantity}</span>
                  </span>
                  <span className="font-weight-bold text-dark">{formatMoney(p.price * p.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="d-flex justify-content-between align-items-center border-top pt-3">
              <span className="font-weight-bold text-dark" style={{ fontSize: '16px' }}>Tổng thanh toán:</span>
              <span className="font-weight-bold text-danger display-4" style={{ fontSize: '24px' }}>{formatMoney(orderDetails.totalPrice)}</span>
            </div>
          </div>
        )}
      </div>
    </ClientLayout>
  );
};

export default OrderDetailPage;
