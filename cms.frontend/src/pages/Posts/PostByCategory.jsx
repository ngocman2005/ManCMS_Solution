import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import ClientLayout from '../../layouts/ClientLayout';
import postApi from '../../api/postApi';
import formatDate from '../../utils/formatDate';
import getImageUrl from '../../utils/imageHelper';

export const PostByCategory = () => {
  const { categoryId } = useParams();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    postApi.getByCategory(categoryId)
      .then((data) => {
        if (data) setPosts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load posts by category:', err);
        setLoading(false);
      });
  }, [categoryId]);

  return (
    <ClientLayout>
      <div className="container py-5">
        <button onClick={() => navigate(-1)} className="btn btn-sm btn-outline-dark mb-4" style={{ borderRadius: '0' }}>
          <i className="fa-solid fa-chevron-left mr-2"></i> Quay lại
        </button>

        <h2 className="mb-4 text-uppercase font-weight-extrabold text-dark" style={{ letterSpacing: '0.5px' }}>
          Bài viết thuộc chuyên mục #{categoryId}
        </h2>

        {loading ? (
          <div className="d-flex justify-content-center py-5">
            <div className="spinner-border text-dark" role="status"></div>
          </div>
        ) : posts.length === 0 ? (
          <div className="alert alert-warning text-center">Chưa có bài viết nào thuộc chuyên mục này.</div>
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
                      style={{ height: '200px', objectFit: 'cover' }}
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=400&auto=format&fit=crop';
                      }}
                    />
                  </Link>
                  <div className="card-body">
                    <Link to={`/blog/${post.id}`} className="text-decoration-none text-dark">
                      <h4 className="card-title font-weight-bold" style={{ fontSize: '16px', lineHeight: '1.4' }}>{post.title}</h4>
                    </Link>
                    <p className="card-text text-muted" style={{ fontSize: '12px' }}>
                      Đăng ngày: {formatDate(post.createdDate)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </ClientLayout>
  );
};

export default PostByCategory;
