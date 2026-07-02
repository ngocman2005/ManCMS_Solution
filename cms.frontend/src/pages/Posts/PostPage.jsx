import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/common/Header';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import postApi from '../../api/postApi';
import formatDate from '../../utils/formatDate';
import getImageUrl from '../../utils/imageHelper';
import '../../styles/post.css';

export const PostPage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    postApi.getAll()
      .then((data) => {
        if (isMounted) {
          setPosts(data || []);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error('Failed to load posts:', err);
        if (isMounted) {
          setLoading(false);
        }
      });
    return () => { isMounted = false; };
  }, []);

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
            Tin tức & Blog Smash Comics
          </h2>

          {loading ? (
            <div className="d-flex justify-content-center py-5">
              <div className="spinner-border text-dark" role="status">
                <span className="sr-only">Đang tải...</span>
              </div>
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-5 border bg-white">Chưa có tin tức nào được cập nhật.</div>
          ) : (
            <div className="row">
              {posts.map((post) => (
                <div className="col-12 col-md-4 mb-4" key={post.id}>
                  <div className="card h-100 border-0 shadow-sm transition-card" style={{ borderRadius: '0' }}>
                    <Link to={`/blog/${post.id}`}>
                      <img
                        src={getImageUrl(post.imageUrl)}
                        className="card-img-top animate-fade"
                        alt={post.title}
                        style={{ height: '220px', objectFit: 'cover' }}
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
                        <h4 className="card-title font-weight-bold" style={{ fontSize: '16px', lineHeight: '1.4' }}>{post.title}</h4>
                      </Link>
                      <p className="card-text text-muted" style={{ fontSize: '12px' }}>
                        Ngày đăng: {formatDate(post.createdDate)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <Footer />
      </div>
    </div>
  );
};

export default PostPage;
