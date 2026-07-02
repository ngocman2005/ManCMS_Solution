import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/common/Header';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import BannerSlider from '../../components/banner/BannerSlider';
import ProductList from '../../components/product/ProductList';
import productApi from '../../api/productApi';
import postApi from '../../api/postApi';
import formatDate from '../../utils/formatDate';
import getImageUrl from '../../utils/imageHelper';

export const Home = () => {
  const [products, setProducts] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [loadingPosts, setLoadingPosts] = useState(true);

  useEffect(() => {
    let isMounted = true;

    // Load products
    productApi.getAll()
      .then((data) => {
        if (isMounted) {
          // Take first 4 products for featured section
          setProducts(data ? data.slice(0, 4) : []);
          setLoadingProducts(false);
        }
      })
      .catch((err) => {
        console.error('Failed to load products for homepage:', err);
        if (isMounted) {
          setLoadingProducts(false);
        }
      });

    // Load posts
    postApi.getAll()
      .then((data) => {
        if (isMounted) {
          setPosts(data ? data.slice(0, 3) : []);
          setLoadingPosts(false);
        }
      })
      .catch((err) => {
        console.error('Failed to load posts for homepage:', err);
        if (isMounted) {
          setLoadingPosts(false);
        }
      });

    return () => { isMounted = false; };
  }, []);

  return (
    <div className="comic-layout">
      {/* 1. Left Comic Strips Sidebar */}
      <div className="comic-sidebar"></div>

      {/* 2. Main Page Content */}
      <div className="main-content-wrapper">
        <Header />
        <Navbar />
        <BannerSlider />

        {/* Home main container */}
        <div className="container py-5">
          {/* Section: Featured New Arrivals */}
          <div className="section-featured-products mb-5">
            <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-2">
              <h3 className="m-0 text-uppercase font-weight-extrabold text-dark" style={{ letterSpacing: '0.5px' }}>
                Featured Arrivals
              </h3>
              <Link to="/shop" className="btn btn-sm btn-outline-dark" style={{ borderRadius: '0', fontWeight: 'bold' }}>
                XEM TẤT CẢ <i className="fa-solid fa-arrow-right ml-1"></i>
              </Link>
            </div>

            {loadingProducts ? (
              <div className="d-flex justify-content-center py-4">
                <div className="spinner-border text-dark" role="status">
                  <span className="sr-only">Đang tải...</span>
                </div>
              </div>
            ) : (
              <ProductList products={products} loading={false} />
            )}
          </div>

          {/* Section: Blog & Articles */}
          <div className="section-news mt-5">
            <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-2">
              <h3 className="m-0 text-uppercase font-weight-extrabold text-dark" style={{ letterSpacing: '0.5px' }}>
                Tin mới nhất
              </h3>
              <Link to="/blog" className="btn btn-sm btn-outline-dark" style={{ borderRadius: '0', fontWeight: 'bold' }}>
                ĐỌC THÊM <i className="fa-solid fa-arrow-right ml-1"></i>
              </Link>
            </div>

            {loadingPosts ? (
              <div className="d-flex justify-content-center py-4">
                <div className="spinner-border text-dark" role="status">
                  <span className="sr-only">Đang tải...</span>
                </div>
              </div>
            ) : posts.length === 0 ? (
              <div className="text-center py-4 text-muted border bg-light">Chưa có tin tức nào mới đăng.</div>
            ) : (
              <div className="row">
                {posts.map((post) => (
                  <div className="col-12 col-md-4 mb-4" key={post.id}>
                    <div className="card h-100 border-0 shadow-sm transition-card" style={{ borderRadius: '0' }}>
                      <Link to={`/blog/${post.id}`}>
                        <img
                          src={getImageUrl(post.imageUrl)}
                          className="card-img-top"
                          alt={post.title}
                          style={{ height: '180px', objectFit: 'cover' }}
                          onError={(e) => {
                            e.target.src = 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=400&auto=format&fit=crop';
                          }}
                        />
                      </Link>
                      <div className="card-body">
                        <span className="badge badge-primary text-uppercase px-2 py-1 mb-2" style={{ backgroundColor: 'var(--primary-color)', color: '#000', fontSize: '10px', fontWeight: 'bold' }}>
                          {post.categoryName || 'Tin tức'}
                        </span>
                        <Link to={`/blog/${post.id}`} className="text-decoration-none text-dark">
                          <h5 className="card-title font-weight-bold" style={{ fontSize: '16px', lineHeight: '1.4' }}>{post.title}</h5>
                        </Link>
                        <p className="card-text text-muted" style={{ fontSize: '12px' }}>
                          Đăng ngày {formatDate(post.createdDate)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <Footer />
      </div>
    </div>
  );
};

export default Home;
