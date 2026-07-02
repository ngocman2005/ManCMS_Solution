import React from 'react';
import { Link } from 'react-router-dom';
import formatDate from '../../utils/formatDate';

export const OrderItem = ({ order, onViewDetails }) => {
  return (
    <div className="card mb-3 border shadow-sm" style={{ borderRadius: '0' }}>
      <div className="card-body d-flex justify-content-between align-items-center flex-wrap gap-2">
        <div>
          <span className="font-weight-bold d-block text-dark mb-1" style={{ fontSize: '15px' }}>
            Đơn hàng #{order.id}
          </span>
          <span className="text-muted d-block" style={{ fontSize: '12px' }}>
            Ngày đặt: {formatDate(order.orderDate)}
          </span>
        </div>
        <div className="d-flex align-items-center gap-3">
          <span className={`badge px-2 py-1 ${order.status === 0 ? 'badge-warning' : order.status === 1 ? 'badge-info' : 'badge-success'}`}>
            {order.status === 0 ? 'Chờ phê duyệt' : order.status === 1 ? 'Đang giao' : 'Đã hoàn thành'}
          </span>
          <button
            onClick={() => onViewDetails(order.id)}
            className="btn btn-sm btn-outline-dark"
            style={{ borderRadius: '0' }}
          >
            Xem chi tiết
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderItem;
