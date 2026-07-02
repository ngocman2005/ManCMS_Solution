import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ClientLayout from '../../layouts/ClientLayout';
import ProductList from '../../components/product/ProductList';
import productApi from '../../api/productApi';

export const ProductByCategory = () => {
  const { categoryId } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    productApi.getByCategory(categoryId)
      .then((data) => {
        if (data) setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load products by category:', err);
        setLoading(false);
      });
  }, [categoryId]);

  return (
    <ClientLayout>
      <div className="container py-5">
        <button onClick={() => navigate(-1)} className="btn btn-sm btn-outline-dark mb-4" style={{ borderRadius: '0' }}>
          <i className="fa-solid fa-chevron-left mr-2"></i> Quay lại
        </button>

        <h2 className="mb-4 text-uppercase font-weight-extrabold text-dark" style={{ letterSpacing: '0.5px' }}>
          Sản phẩm thuộc danh mục #{categoryId}
        </h2>

        <ProductList products={products} loading={loading} />
      </div>
    </ClientLayout>
  );
};

export default ProductByCategory;
