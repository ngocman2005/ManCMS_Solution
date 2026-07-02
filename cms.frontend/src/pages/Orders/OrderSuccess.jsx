import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import ClientLayout from '../../layouts/ClientLayout';

export const OrderSuccess = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const orderId = params.get('orderId') || 'N/A';

  return (
    <ClientLayout>
      <div className="container py-5 text-center">
        <div className="bg-white border p-5 shadow-sm mx-auto" style={{ maxWidth: '600px', borderRadius: '0' }}>
          <i className="fa-solid fa-circle-check fa-4x text-success mb-3"></i>
          <h3 className="font-weight-extrabold text-uppercase text-dark mb-2">ĐẶT HÀNG THÀNH CÔNG!</h3>
          <p className="text-muted mb-4" style={{ fontSize: '15px' }}>
            Đơn hàng của bạn đã được chuyển đến bộ phận xử lý hệ thống.
          </p>
          <div className="bg-light p-3 border mb-4 text-left" style={{ fontSize: '14px', borderRadius: '0' }}>
            <p className="mb-2"><strong>Mã đơn hàng:</strong> #{orderId}</p>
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
    </ClientLayout>
  );
};

export default OrderSuccess;
