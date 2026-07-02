import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ClientLayout from '../../layouts/ClientLayout';
import categoryProductApi from '../../api/categoryProductApi';

export const CategoryProductPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    categoryProductApi.getAll()
      .then((data) => {
        if (data) setCategories(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load product categories:', err);
        setLoading(false);
      });
  }, []);

  return (
    <ClientLayout>
      <div className="container py-5">
        <h2 className="mb-4 text-uppercase font-weight-extrabold text-dark" style={{ letterSpacing: '0.5px' }}>
          Danh mục sản phẩm cửa hàng
        </h2>

        {loading ? (
          <div className="d-flex justify-content-center py-5">
            <div className="spinner-border text-dark" role="status"></div>
          </div>
        ) : categories.length === 0 ? (
          <div className="alert alert-warning text-center">Chưa có danh mục sản phẩm nào.</div>
        ) : (
          <div className="row">
            {categories.map((cat) => (
              <div className="col-12 col-md-4 mb-4" key={cat.id}>
                <div
                  onClick={() => navigate(`/shop?category=${cat.id}`)}
                  className="card h-100 border p-4 shadow-sm hover-lift cursor-pointer bg-white transition-card"
                  style={{ borderRadius: '0' }}
                >
                  <h4 className="font-weight-bold text-dark mb-2">{cat.name}</h4>
                  <p className="text-muted mb-0" style={{ fontSize: '13px' }}>
                    {cat.description || 'Xem tất cả sản phẩm thuộc chuyên mục này.'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </ClientLayout>
  );
};

export default CategoryProductPage;
