import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../../components/common/Header';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import Loading from '../../components/common/Loading';
import postApi from '../../api/postApi';
import formatDate from '../../utils/formatDate';
import getImageUrl from '../../utils/imageHelper';

export const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    postApi.getById(id)
      .then((data) => {
        if (data) {
          setPost(data);
        } else {
          setError('Không tìm thấy bài viết yêu cầu.');
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load post details:', err);
        setError(err.message || 'Lỗi kết nối máy chủ khi lấy chi tiết bài viết.');
        setLoading(false);
      });
  }, [id]);

  return (
    <div className="comic-layout">
      {/* Sidebar */}
      <div className="comic-sidebar"></div>

      {/* Main Content */}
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
          ) : !post ? (
            <div className="alert alert-warning p-4 text-center my-4" style={{ borderRadius: '0' }}>
              Không tìm thấy bài viết.
            </div>
          ) : (
            <article className="bg-white p-4 p-md-5 border shadow-sm mx-auto" style={{ maxWidth: '800px', borderRadius: '0' }}>
              {/* Post Title */}
              <h1 className="font-weight-extrabold text-dark mb-3" style={{ fontSize: '32px', lineHeight: '1.3' }}>
                {post.title}
              </h1>

              {/* Post Date & Meta */}
              <div className="d-flex align-items-center mb-4 text-muted pb-3 border-bottom" style={{ fontSize: '13px' }}>
                <span className="mr-3">
                  <i className="fa-regular fa-clock mr-1"></i> {formatDate(post.createdDate)}
                </span>
                <span>
                  <i className="fa-solid fa-folder mr-1"></i> {post.categoryName || 'Tin tức'}
                </span>
              </div>

              {/* Post Featured Image */}
              {post.imageUrl && (
                <div className="post-banner mb-4 text-center">
                  <img
                    src={getImageUrl(post.imageUrl)}
                    alt={post.title}
                    className="img-fluid border p-2"
                    style={{ maxHeight: '400px', width: '100%', objectFit: 'cover' }}
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=400&auto=format&fit=crop';
                    }}
                  />
                </div>
              )}

              {/* Post Content */}
              <div
                className="post-content text-dark"
                style={{ fontSize: '15px', lineHeight: '1.8' }}
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </article>
          )}
        </div>

        <Footer />
      </div>
    </div>
  );
};

export default PostDetail;
