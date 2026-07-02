import React from 'react';
import formatMoney from '../../utils/formatMoney';

export const OrderDetailItem = ({ product }) => {
  return (
    <div className="d-flex justify-content-between align-items-center mb-2 pb-2 border-bottom" style={{ fontSize: '13px' }}>
      <div className="text-dark">
        {product.name} <span className="text-muted">x{product.quantity}</span>
      </div>
      <span className="font-weight-bold text-dark">
        {formatMoney(product.price * product.quantity)}
      </span>
    </div>
  );
};

export default OrderDetailItem;
