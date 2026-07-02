import React from 'react';
import { Link } from 'react-router-dom';
import formatMoney from '../../utils/formatMoney';
import getImageUrl from '../../utils/imageHelper';

export const CartItem = ({ item, updateQuantity, removeFromCart }) => {
  return (
    <div className="d-flex justify-content-between align-items-center mb-3 pb-3 border-bottom">
      <div className="d-flex align-items-center">
        <Link to={`/product/${item.id}`}>
          <img
            src={getImageUrl(item.imageUrl)}
            alt={item.name}
            style={{ width: '50px', height: '65px', objectFit: 'cover' }}
            className="border mr-3"
          />
        </Link>
        <div>
          <Link to={`/product/${item.id}`} className="text-dark font-weight-bold text-decoration-none hover-text-primary" style={{ fontSize: '14px' }}>
            {item.name}
          </Link>
          <span className="text-muted d-block" style={{ fontSize: '11px' }}>
            Giá: {formatMoney(item.price)}
          </span>
        </div>
      </div>
      <div className="d-flex align-items-center">
        <div className="d-inline-flex align-items-center border mr-3" style={{ height: '28px' }}>
          <button
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            className="btn border-0 px-2 bg-transparent h-100 font-weight-bold"
          >
            -
          </button>
          <span className="px-2 font-weight-bold" style={{ fontSize: '12px', minWidth: '20px', textAlign: 'center' }}>
            {item.quantity}
          </span>
          <button
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            className="btn border-0 px-2 bg-transparent h-100 font-weight-bold"
          >
            +
          </button>
        </div>
        <button
          onClick={() => removeFromCart(item.id)}
          className="btn btn-sm btn-link text-danger p-0"
        >
          <i className="fa-solid fa-trash-can"></i>
        </button>
      </div>
    </div>
  );
};

export default CartItem;
