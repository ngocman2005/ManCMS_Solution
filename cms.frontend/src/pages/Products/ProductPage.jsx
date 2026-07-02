import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../../components/common/Header';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import ProductFilter from '../../components/product/ProductFilter';
import ProductList from '../../components/product/ProductList';
import productApi from '../../api/productApi';
import categoryProductApi from '../../api/categoryProductApi';

export const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter & Sort States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('latest');

  const location = useLocation();

  // Parse category parameter from URL on load/change
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const catParam = params.get('category');
    if (catParam) {
      setSelectedCategory(parseInt(catParam));
    } else {
      setSelectedCategory('');
    }
  }, [location]);

  // Fetch initial data
  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    // Get categories for filter dropdown
    categoryProductApi.getAll()
      .then((data) => {
        if (isMounted && data) {
          setCategories(data);
        }
      })
      .catch((err) => console.error('Failed to load filter categories:', err));

    // Get all products
    productApi.getAll()
      .then((data) => {
        if (isMounted) {
          setProducts(data || []);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error('Failed to load store products:', err);
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => { isMounted = false; };
  }, []);

  // Filter and Sort Logic
  useEffect(() => {
    let updatedProducts = [...products];

    // Filter by category
    if (selectedCategory) {
      updatedProducts = updatedProducts.filter(
        (p) => p.categoryProductId === selectedCategory
      );
    }

    // Search query
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      updatedProducts = updatedProducts.filter((p) =>
        p.name.toLowerCase().includes(query)
      );
    }

    // Sort by criteria
    if (sortBy === 'priceAsc') {
      updatedProducts.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'priceDesc') {
      updatedProducts.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'nameAsc') {
      updatedProducts.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      // Default: latest (descending ID)
      updatedProducts.sort((a, b) => b.id - a.id);
    }

    setFilteredProducts(updatedProducts);
  }, [products, selectedCategory, searchQuery, sortBy]);

  return (
    <div className="comic-layout">
      {/* Sidebar */}
      <div className="comic-sidebar"></div>

      {/* Main Content */}
      <div className="main-content-wrapper">
        <Header />
        <Navbar />

        <div className="container py-4">
          <h2 className="mb-4 text-uppercase font-weight-extrabold text-dark" style={{ letterSpacing: '0.5px' }}>
            Store Catalog
          </h2>

          <ProductFilter
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            sortBy={sortBy}
            setSortBy={setSortBy}
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />

          <ProductList products={filteredProducts} loading={loading} />
        </div>

        <Footer />
      </div>
    </div>
  );
};

export default ProductPage;
