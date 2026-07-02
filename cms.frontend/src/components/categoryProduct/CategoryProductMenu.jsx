import React from 'react';
import { useNavigate } from 'react-router-dom';

export const CategoryProductMenu = ({ categories, selectedCategory, setSelectedCategory }) => {
  const navigate = useNavigate();

  const handleSelect = (id) => {
    setSelectedCategory(id);
    if (id === '') {
      navigate('/shop');
    } else {
      navigate(`/shop?category=${id}`);
    }
  };

  return (
    <div className="list-group mb-4" style={{ borderRadius: '0' }}>
      <div className="list-group-item bg-dark text-white text-uppercase font-weight-bold" style={{ fontSize: '12px', letterSpacing: '0.5px' }}>
        Danh mục sản phẩm
      </div>
      <button
        onClick={() => handleSelect('')}
        className={`list-group-item list-group-item-action text-left font-weight-bold ${
          selectedCategory === '' ? 'active bg-secondary border-secondary' : 'text-dark'
        }`}
        style={{ fontSize: '13px' }}
      >
        Tất cả sản phẩm
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => handleSelect(cat.id)}
          className={`list-group-item list-group-item-action text-left font-weight-bold ${
            selectedCategory === cat.id ? 'active bg-secondary border-secondary' : 'text-dark'
          }`}
          style={{ fontSize: '13px' }}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
};

export default CategoryProductMenu;
