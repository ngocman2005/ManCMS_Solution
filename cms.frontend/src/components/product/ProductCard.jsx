import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import formatMoney from '../../utils/formatMoney';
import getImageUrl from '../../utils/imageHelper';

export const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  return (
    <div className="card h-100 border-0 shadow-sm transition-card position-relative overflow-hidden" style={{ borderRadius: '0' }}>
      {/* Product Image */}
      <Link to={`/product/${product.id}`} className="text-decoration-none text-dark d-block" style={{ overflow: 'hidden' }}>
        <img
          src={getImageUrl(product.imageUrl)}
          className="card-img-top"
          alt={product.name}
          style={{
            height: '240px',
            objectFit: 'cover',
            transition: 'transform 0.4s ease'
          }}
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=400&auto=format&fit=crop';
          }}
        />
      </Link>

      {/* Product Details */}
      <div className="card-body d-flex flex-column p-3 bg-white">
        <Link to={`/product/${product.id}`} className="text-decoration-none text-dark d-block mb-1">
          <h5 className="card-title text-truncate m-0" style={{ fontSize: '15px', fontWeight: 'bold' }}>
            {product.name}
          </h5>
        </Link>
        
        <p className="card-text text-muted mb-2 text-truncate" style={{ fontSize: '13px' }}>
          {product.description || 'Không có mô tả sản phẩm.'}
        </p>

        <div className="mt-auto d-flex justify-content-between align-items-center">
          <span className="font-weight-bold text-danger" style={{ fontSize: '16px' }}>
            {formatMoney(product.price)}
          </span>
          <span className="text-muted" style={{ fontSize: '11px' }}>
            Kho: {product.stockQuantity}
          </span>
        </div>
      </div>

      {/* Cart Quick Action Button */}
      <div className="card-footer p-2 bg-white border-top-0">
        <button
          onClick={handleAddToCart}
          disabled={product.stockQuantity <= 0}
          className="btn btn-sm btn-dark w-100 font-weight-bold text-uppercase"
          style={{ borderRadius: '0', fontSize: '12px', padding: '8px 0' }}
        >
          {product.stockQuantity > 0 ? (
            <>
              <i className="fa-solid fa-cart-shopping mr-2"></i>Thêm giỏ hàng
            </>
          ) : (
            'Hết hàng'
          )}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
