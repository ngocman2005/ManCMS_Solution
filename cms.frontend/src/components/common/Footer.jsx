import React from 'react';
import '../../styles/footer.css';

export const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-5 pb-4 mt-auto">
      <div className="container">
        <div className="row text-md-left">
          <div className="col-md-4 col-lg-4 col-xl-4 mx-auto mt-3">
            <h5 className="text-uppercase mb-4 font-weight-bold text-white text-uppercase" style={{ letterSpacing: '1px' }}>SMASH COMICS</h5>
            <p className="text-muted" style={{ fontSize: '14px', lineHeight: '1.6' }}>
              Cửa hàng Anime, Manga và phụ kiện bản quyền hàng đầu. Chúng tôi cung cấp các sản phẩm chất lượng cao nhập khẩu trực tiếp từ Nhật Bản.
            </p>
          </div>

          <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mt-3">
            <h6 className="text-uppercase mb-4 font-weight-bold text-uppercase" style={{ letterSpacing: '1.5px', color: 'var(--primary-color)' }}>Sản phẩm</h6>
            <p><a href="/shop?category=6" className="text-muted text-decoration-none hover-text-primary-light">Truyện tranh Manga</a></p>
            <p><a href="/shop?category=5" className="text-muted text-decoration-none hover-text-primary-light">Mô hình Figures</a></p>
            <p><a href="/shop?category=3" className="text-muted text-decoration-none hover-text-primary-light">Trang phục Apparel</a></p>
            <p><a href="/shop?category=2" className="text-muted text-decoration-none hover-text-primary-light">Phụ kiện Accessories</a></p>
          </div>

          <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mt-3">
            <h6 className="text-uppercase mb-4 font-weight-bold text-uppercase" style={{ letterSpacing: '1.5px', color: 'var(--primary-color)' }}>Liên kết nhanh</h6>
            <p><a href="/" className="text-muted text-decoration-none hover-text-primary-light">Trang chủ</a></p>
            <p><a href="/blog" className="text-muted text-decoration-none hover-text-primary-light">Tin tức & Blog</a></p>
            <p><a href="/cart" className="text-muted text-decoration-none hover-text-primary-light">Giỏ hàng</a></p>
            <p><a href="/profile" className="text-muted text-decoration-none hover-text-primary-light">Tài khoản</a></p>
          </div>

          <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mt-3">
            <h6 className="text-uppercase mb-4 font-weight-bold text-uppercase" style={{ letterSpacing: '1.5px', color: 'var(--primary-color)' }}>Liên hệ</h6>
            <p className="text-muted" style={{ fontSize: '14px' }}><i className="fas fa-home mr-3"></i> Quận 1, TP. Hồ Chí Minh</p>
            <p className="text-muted" style={{ fontSize: '14px' }}><i className="fas fa-envelope mr-3"></i> support@smashcomics.com</p>
            <p className="text-muted" style={{ fontSize: '14px' }}><i className="fas fa-phone mr-3"></i> +84 123 456 789</p>
          </div>
        </div>

        <hr className="mb-4 bg-secondary" />

        <div className="row align-items-center">
          <div className="col-md-7 col-lg-8">
            <p className="text-muted" style={{ fontSize: '13px' }}>
              © {new Date().getFullYear()} Bản quyền thuộc về <strong className="text-white">SMASH COMICS</strong>. Thiết kế bởi ThaiCMS.
            </p>
          </div>

          <div className="col-md-5 col-lg-4">
            <div className="text-center text-md-right">
              <ul className="list-unstyled list-inline m-0">
                <li className="list-inline-item mr-3">
                  <a href="#!" className="text-muted text-decoration-none hover-text-primary-light"><i className="fab fa-facebook-f fa-lg"></i></a>
                </li>
                <li className="list-inline-item mr-3">
                  <a href="#!" className="text-muted text-decoration-none hover-text-primary-light"><i className="fab fa-twitter fa-lg"></i></a>
                </li>
                <li className="list-inline-item mr-3">
                  <a href="#!" className="text-muted text-decoration-none hover-text-primary-light"><i className="fab fa-instagram fa-lg"></i></a>
                </li>
                <li className="list-inline-item">
                  <a href="#!" className="text-muted text-decoration-none hover-text-primary-light"><i className="fab fa-youtube fa-lg"></i></a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
