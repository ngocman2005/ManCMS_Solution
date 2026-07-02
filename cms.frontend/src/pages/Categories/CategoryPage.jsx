import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ClientLayout from '../../layouts/ClientLayout';
import categoryApi from '../../api/categoryApi';

export const CategoryPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    categoryApi.getAll()
      .then((data) => {
        if (data) setCategories(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load blog categories:', err);
        setLoading(false);
      });
  }, []);

  return (
    <ClientLayout>
      <div className="container py-5">
        <h2 className="mb-4 text-uppercase font-weight-extrabold text-dark" style={{ letterSpacing: '0.5px' }}>
          Danh mục tin tức & Blog
        </h2>

        {loading ? (
          <div className="d-flex justify-content-center py-5">
            <div className="spinner-border text-dark" role="status"></div>
          </div>
        ) : categories.length === 0 ? (
          <div className="alert alert-warning text-center">Chưa có danh mục tin tức nào.</div>
        ) : (
          <div className="row">
            {categories.map((cat) => (
              <div className="col-12 col-md-4 mb-4" key={cat.id}>
                <div
                  onClick={() => navigate(`/posts/category/${cat.id}`)}
                  className="card h-100 border p-4 shadow-sm hover-lift cursor-pointer bg-white transition-card"
                  style={{ borderRadius: '0' }}
                >
                  <h4 className="font-weight-bold text-dark mb-2">{cat.name}</h4>
                  <p className="text-muted mb-0" style={{ fontSize: '13px' }}>
                    {cat.description || 'Xem tin tức thuộc chuyên mục này.'}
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

export default CategoryPage;
