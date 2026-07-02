import React from 'react';
import { Link } from 'react-router-dom';

export const CategoryMenu = ({ categories, activeCategoryId }) => {
  return (
    <div className="list-group" style={{ borderRadius: '0' }}>
      <div className="list-group-item bg-dark text-white text-uppercase font-weight-bold" style={{ fontSize: '12px', letterSpacing: '0.5px' }}>
        Chuyên mục tin tức
      </div>
      {categories.map((cat) => (
        <Link
          key={cat.id}
          to={`/posts/category/${cat.id}`}
          className={`list-group-item list-group-item-action font-weight-bold ${
            activeCategoryId === cat.id ? 'active bg-secondary border-secondary' : 'text-dark'
          }`}
          style={{ fontSize: '13px' }}
        >
          {cat.name}
        </Link>
      ))}
    </div>
  );
};

export default CategoryMenu;
