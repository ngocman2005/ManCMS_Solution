import React from 'react';

export const Loading = () => {
  return (
    <div className="d-flex justify-content-center align-items-center py-5 my-5" style={{ minHeight: '200px' }}>
      <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem', color: 'var(--primary-color) !important' }}>
        <span className="sr-only">Đang tải...</span>
      </div>
    </div>
  );
};

export default Loading;
