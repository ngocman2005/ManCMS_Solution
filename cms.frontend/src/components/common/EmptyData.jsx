import React from 'react';

export const EmptyData = ({ message = 'Không tìm thấy dữ liệu nào.' }) => {
  return (
    <div className="text-center py-5 px-3 border my-4 bg-light shadow-sm" style={{ borderStyle: 'dashed !important' }}>
      <i className="fa-solid fa-folder-open fa-2x text-muted mb-3"></i>
      <p className="text-secondary mb-0 font-weight-bold" style={{ fontSize: '15px' }}>{message}</p>
    </div>
  );
};

export default EmptyData;
