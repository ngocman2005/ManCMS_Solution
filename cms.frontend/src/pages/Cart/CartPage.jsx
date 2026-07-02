import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import Header from '../../components/common/Header';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import formatMoney from '../../utils/formatMoney';
import getImageUrl from '../../utils/imageHelper';
import '../../styles/cart.css';

export const CartPage = () => {
  const { cartItems, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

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
            Giỏ Hàng Của Bạn
          </h2>

          {cartItems.length === 0 ? (
            <div className="text-center py-5 border bg-white p-4" style={{ borderRadius: '0' }}>
              <i className="fa-solid fa-cart-shopping fa-3x text-muted mb-3" style={{ opacity: 0.5 }}></i>
              <h4 className="text-secondary font-weight-bold">Giỏ hàng của bạn đang trống</h4>
              <p className="text-muted mb-4">Hãy tiếp tục lướt cửa hàng để tìm kiếm những cuốn truyện tranh và mô hình ưng ý nhé!</p>
              <Link to="/shop" className="btn btn-smash">
                MUA SẮM NGAY
              </Link>
            </div>
          ) : (
            <div className="row">
              {/* Left: Items List */}
              <div className="col-12 col-lg-8 mb-4">
                <div className="bg-white border p-3 shadow-sm" style={{ borderRadius: '0' }}>
                  <div className="table-responsive">
                    <table className="table table-hover align-middle m-0">
                      <thead>
                        <tr className="text-uppercase text-secondary font-weight-bold" style={{ fontSize: '11px', letterSpacing: '0.5px' }}>
                          <th scope="col" className="border-0">Sản phẩm</th>
                          <th scope="col" className="border-0 text-center">Đơn giá</th>
                          <th scope="col" className="border-0 text-center">Số lượng</th>
                          <th scope="col" className="border-0 text-center">Tạm tính</th>
                          <th scope="col" className="border-0 text-center">Xóa</th>
                        </tr>
                      </thead>
                      <tbody>
                        {cartItems.map((item) => (
                          <tr key={item.id}>
                            <td className="align-middle">
                              <div className="d-flex align-items-center">
                                <Link to={`/product/${item.id}`}>
                                  <img
                                    src={getImageUrl(item.imageUrl)}
                                    alt={item.name}
                                    style={{ width: '60px', height: '80px', objectFit: 'cover' }}
                                    className="border mr-3"
                                    onError={(e) => {
                                      e.target.src = 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=400&auto=format&fit=crop';
                                    }}
                                  />
                                </Link>
                                <div>
                                  <Link to={`/product/${item.id}`} className="text-dark font-weight-bold text-decoration-none hover-text-primary" style={{ fontSize: '14px' }}>
                                    {item.name}
                                  </Link>
                                  <span className="text-muted d-block" style={{ fontSize: '11px' }}>ID: {item.id}</span>
                                </div>
                              </div>
                            </td>
                            <td className="align-middle text-center font-weight-bold text-dark" style={{ fontSize: '14px' }}>
                              {formatMoney(item.price)}
                            </td>
                            <td className="align-middle text-center">
                              <div className="d-inline-flex align-items-center border" style={{ height: '32px' }}>
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  className="btn border-0 px-2 bg-transparent h-100 font-weight-bold text-dark"
                                  style={{ fontSize: '14px' }}
                                >
                                  -
                                </button>
                                <span className="px-2 font-weight-bold text-dark" style={{ minWidth: '25px', textAlign: 'center', fontSize: '13px' }}>
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  className="btn border-0 px-2 bg-transparent h-100 font-weight-bold text-dark"
                                  style={{ fontSize: '14px' }}
                                >
                                  +
                                </button>
                              </div>
                            </td>
                            <td className="align-middle text-center font-weight-bold text-danger" style={{ fontSize: '14px' }}>
                              {formatMoney(item.price * item.quantity)}
                            </td>
                            <td className="align-middle text-center">
                              <button
                                onClick={() => removeFromCart(item.id)}
                                className="btn btn-sm btn-link text-danger p-0"
                                aria-label="Xóa sản phẩm"
                              >
                                <i className="fa-solid fa-trash-can fa-lg"></i>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Cart Footer Actions */}
                  <div className="d-flex justify-content-between align-items-center border-top pt-3 mt-3">
                    <Link to="/shop" className="btn btn-sm btn-outline-dark" style={{ borderRadius: '0', fontWeight: 'bold' }}>
                      <i className="fa-solid fa-arrow-left-long mr-2"></i> Tiếp tục mua sắm
                    </Link>
                    <button
                      onClick={clearCart}
                      className="btn btn-sm btn-outline-danger"
                      style={{ borderRadius: '0', fontWeight: 'bold' }}
                    >
                      <i className="fa-solid fa-circle-xmark mr-2"></i> Xóa toàn bộ giỏ
                    </button>
                  </div>
                </div>
              </div>

              {/* Right: Summary panel */}
              <div className="col-12 col-lg-4">
                <div className="bg-white border p-3 shadow-sm" style={{ borderRadius: '0' }}>
                  <h4 className="font-weight-extrabold text-uppercase pb-2 border-bottom text-dark" style={{ fontSize: '16px', letterSpacing: '0.5px' }}>
                    Tóm tắt đơn hàng
                  </h4>

                  <div className="d-flex justify-content-between align-items-center my-3" style={{ fontSize: '14px' }}>
                    <span className="text-secondary">Số lượng sản phẩm:</span>
                    <span className="font-weight-bold text-dark">{cartItems.reduce((acc, i) => acc + i.quantity, 0)}</span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center mb-3" style={{ fontSize: '14px' }}>
                    <span className="text-secondary">Phí giao hàng:</span>
                    <span className="font-weight-bold text-success">Miễn phí</span>
                  </div>

                  <div className="d-flex justify-content-between align-items-center border-top pt-3 mb-4">
                    <span className="font-weight-bold text-dark" style={{ fontSize: '16px' }}>Tổng thanh toán:</span>
                    <span className="font-weight-bold text-danger display-4" style={{ fontSize: '24px' }}>{formatMoney(cartTotal)}</span>
                  </div>

                  <button
                    onClick={() => navigate('/checkout')}
                    className="btn btn-smash w-100 py-3"
                    style={{ fontSize: '14px' }}
                  >
                    TIẾN HÀNH THANH TOÁN <i className="fa-solid fa-chevron-right ml-2"></i>
                  </button>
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

export default CartPage;
