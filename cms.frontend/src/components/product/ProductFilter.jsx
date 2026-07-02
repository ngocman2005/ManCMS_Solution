import React from 'react';

export const ProductFilter = ({
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
  categories,
  selectedCategory,
  setSelectedCategory
}) => {
  return (
    <div className="bg-white p-3 border mb-4 shadow-sm" style={{ borderRadius: '0' }}>
      <div className="row align-items-center gap-3">
        {/* Search Input */}
        <div className="col-12 col-md-4">
          <label className="font-weight-bold text-uppercase text-secondary mb-1" style={{ fontSize: '11px' }}>Tìm kiếm</label>
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              placeholder="Nhập tên sản phẩm..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ borderRadius: '0' }}
            />
            <div className="input-group-append">
              <span className="input-group-text bg-dark text-white border-0" style={{ borderRadius: '0' }}>
                <i className="fa-solid fa-magnifying-glass"></i>
              </span>
            </div>
          </div>
        </div>

        {/* Category Selector */}
        <div className="col-12 col-sm-6 col-md-4">
          <label className="font-weight-bold text-uppercase text-secondary mb-1" style={{ fontSize: '11px' }}>Chuyên mục</label>
          <select
            className="form-control"
            value={selectedCategory || ''}
            onChange={(e) => setSelectedCategory(e.target.value ? parseInt(e.target.value) : '')}
            style={{ borderRadius: '0' }}
          >
            <option value="">Tất cả danh mục</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* Sorting Dropdown */}
        <div className="col-12 col-sm-6 col-md-4">
          <label className="font-weight-bold text-uppercase text-secondary mb-1" style={{ fontSize: '11px' }}>Sắp xếp</label>
          <select
            className="form-control"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{ borderRadius: '0' }}
          >
            <option value="latest">Mới nhất</option>
            <option value="priceAsc">Giá tăng dần</option>
            <option value="priceDesc">Giá giảm dần</option>
            <option value="nameAsc">Tên A-Z</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default ProductFilter;
