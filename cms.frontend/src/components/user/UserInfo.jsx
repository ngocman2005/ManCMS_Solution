import React from 'react';

export const UserInfo = ({ user }) => {
  if (!user) return null;

  return (
    <div className="bg-light p-3 border mb-4" style={{ borderRadius: '0' }}>
      <div className="d-flex align-items-center">
        <div
          className="rounded-circle bg-dark text-white d-flex align-items-center justify-content-center mr-3"
          style={{ width: '50px', height: '50px', fontSize: '18px', fontWeight: 'bold' }}
        >
          {user.fullName ? user.fullName.charAt(0).toUpperCase() : 'U'}
        </div>
        <div>
          <h5 className="m-0 font-weight-bold text-dark" style={{ fontSize: '15px' }}>{user.fullName}</h5>
          <span className="text-muted" style={{ fontSize: '12px' }}>{user.email}</span>
        </div>
      </div>
    </div>
  );
};

export default UserInfo;
