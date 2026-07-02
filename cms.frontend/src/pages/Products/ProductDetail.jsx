import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import Header from '../../components/common/Header';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import Loading from '../../components/common/Loading';
import productApi from '../../api/productApi';
import formatMoney from '../../utils/formatMoney';
import getImageUrl from '../../utils/imageHelper';

export const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    productApi.getById(id)
      .then((data) => {
        if (data) {
          setProduct(data);
        } else {
          setError('Không tìm thấy thông tin sản phẩm.');
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load product details:', err);
        setError(err.message || 'Lỗi kết nối máy chủ khi lấy chi tiết sản phẩm.');
        setLoading(false);
      });
  }, [id]);

  const handleQuantityChange = (val) => {
    if (val < 1) return;
    if (product && val > product.stockQuantity) return;
    setQuantity(val);
  };

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, quantity);
  };

  return (
    <div className="comic-layout">
      {/* Sidebar */}
      <div className="comic-sidebar"></div>

      {/* Main content */}
      <div className="main-content-wrapper">
        <Header />
        <Navbar />

        <div className="container py-5">
          {/* Back Button */}
          <button
            onClick={() => navigate(-1)}
            className="btn btn-sm btn-outline-dark mb-4"
            style={{ borderRadius: '0', fontWeight: 'bold' }}
          >
            <i className="fa-solid fa-chevron-left mr-2"></i> Quay lại
          </button>

          {loading ? (
            <Loading />
          ) : error ? (
            <div className="alert alert-danger p-4 text-center my-4" style={{ borderRadius: '0' }}>
              <i className="fa-solid fa-triangle-exclamation mr-2 fa-lg"></i> {error}
            </div>
          ) : !product ? (
            <div className="alert alert-warning p-4 text-center my-4" style={{ borderRadius: '0' }}>
              Không tìm thấy sản phẩm.
            </div>
          ) : (
            <div className="row bg-white p-4 border shadow-sm" style={{ borderRadius: '0' }}>
              {/* Product Image Column */}
              <div className="col-12 col-md-5 mb-4 mb-md-0 text-center">
                <img
                  src={getImageUrl(product.imageUrl)}
                  alt={product.name}
                  className="img-fluid border p-2"
                  style={{
                    maxHeight: '450px',
                    objectFit: 'contain',
                    boxShadow: '0 5px 15px rgba(0,0,0,0.05)'
                  }}
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=400&auto=format&fit=crop';
                  }}
                />
              </div>

              {/* Product Info Column */}
              <div className="col-12 col-md-7 d-flex flex-column pl-md-4">
                <h2 className="font-weight-extrabold text-uppercase text-dark mb-2" style={{ letterSpacing: '0.5px' }}>
                  {product.name}
                </h2>
                
                <div className="d-flex align-items-center mb-3">
                  <span className="badge badge-secondary px-2 py-1 mr-3" style={{ fontSize: '11px', textTransform: 'uppercase' }}>
                    Danh mục ID: {product.categoryProductId}
                  </span>
                  <span className={`font-weight-bold ${product.stockQuantity > 0 ? 'text-success' : 'text-danger'}`} style={{ fontSize: '13px' }}>
                    {product.stockQuantity > 0 ? `Còn hàng (Kho: ${product.stockQuantity})` : 'Hết hàng'}
                  </span>
                </div>

                <div className="price-tag mb-4">
                  <h3 className="text-danger font-weight-bold display-4 m-0" style={{ fontSize: '32px' }}>
                    {formatMoney(product.price)}
                  </h3>
                </div>

                <div className="description-block mb-4 pb-4 border-bottom">
                  <h5 className="font-weight-bold text-uppercase text-secondary mb-2" style={{ fontSize: '12px' }}>Mô tả chi tiết</h5>
                  <p className="text-muted" style={{ lineHeight: '1.6', fontSize: '14px' }}>
                    {product.description || 'Sản phẩm chưa có mô tả chi tiết từ quản trị viên. Đây là sản phẩm Anime/Manga bản quyền chất lượng cao.'}
                  </p>
                </div>

                {/* Purchase Area */}
                {product.stockQuantity > 0 && (
                  <div className="purchase-controls d-flex flex-wrap align-items-center gap-3">
                    {/* Quantity Picker */}
                    <div className="d-flex align-items-center border mr-3" style={{ height: '44px' }}>
                      <button
                        onClick={() => handleQuantityChange(quantity - 1)}
                        className="btn border-0 px-3 bg-transparent h-100 font-weight-bold text-dark"
                        style={{ fontSize: '16px' }}
                      >
                        -
                      </button>
                      <span className="px-3 font-weight-bold text-dark" style={{ minWidth: '40px', textAlign: 'center' }}>
                        {quantity}
                      </span>
                      <button
                        onClick={() => handleQuantityChange(quantity + 1)}
                        className="btn border-0 px-3 bg-transparent h-100 font-weight-bold text-dark"
                        style={{ fontSize: '16px' }}
                      >
                        +
                      </button>
                    </div>

                    {/* Add to Cart Button */}
                    <button
                      onClick={handleAddToCart}
                      className="btn btn-smash px-4 py-2"
                      style={{ height: '44px', display: 'flex', alignItems: 'center' }}
                    >
                      <i className="fa-solid fa-cart-plus mr-2"></i> THÊM VÀO GIỎ HÀNG
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <Footer />
      </div>
    </div>
  );
};

export default ProductDetail;
