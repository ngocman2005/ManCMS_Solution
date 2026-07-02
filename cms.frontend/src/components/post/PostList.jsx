import React from 'react';
import PostCard from './PostCard';
import EmptyData from '../common/EmptyData';

export const PostList = ({ posts, loading }) => {
  if (loading) {
    return (
      <div className="d-flex justify-content-center py-5">
        <div className="spinner-border text-dark" role="status"></div>
      </div>
    );
  }

  if (!posts || posts.length === 0) {
    return <EmptyData message="Không tìm thấy bài viết nào." />;
  }

  return (
    <div className="row">
      {posts.map((post) => (
        <div className="col-12 col-md-4 mb-4" key={post.id}>
          <PostCard post={post} />
        </div>
      ))}
    </div>
  );
};

export default PostList;
