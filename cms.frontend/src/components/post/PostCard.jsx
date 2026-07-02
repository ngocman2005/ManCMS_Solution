import React from 'react';
import { Link } from 'react-router-dom';
import formatDate from '../../utils/formatDate';
import getImageUrl from '../../utils/imageHelper';

export const PostCard = ({ post }) => {
  return (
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
        <span className="badge badge-primary text-uppercase px-2 py-1 mb-2" style={{ backgroundColor: 'var(--primary-color)', color: '#000', fontSize: '10px', fontWeight: 'bold' }}>
          {post.categoryName || 'Tin tức'}
        </span>
        <Link to={`/blog/${post.id}`} className="text-decoration-none text-dark">
          <h4 className="card-title font-weight-bold" style={{ fontSize: '16px', lineHeight: '1.4' }}>{post.title}</h4>
        </Link>
        <p className="card-text text-muted" style={{ fontSize: '12px' }}>
          Đăng ngày: {formatDate(post.createdDate)}
        </p>
      </div>
    </div>
  );
};

export default PostCard;
