import React from 'react';
import ProductCard from './ProductCard';
import EmptyData from '../common/EmptyData';

export const ProductList = ({ products, loading }) => {
  if (loading) {
    return (
      <div className="d-flex justify-content-center py-5 my-5">
        <div className="spinner-border text-dark" role="status">
          <span className="sr-only">Đang tải...</span>
        </div>
      </div>
    );
  }

  if (!products || products.length === 0) {
    return <EmptyData message="Không tìm thấy sản phẩm nào phù hợp." />;
  }

  return (
    <div className="row">
      {products.map((product) => (
        <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4" key={product.id}>
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
};

export default ProductList;
