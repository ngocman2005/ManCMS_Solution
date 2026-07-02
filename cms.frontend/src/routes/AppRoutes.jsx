import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Pages
import Home from '../pages/Home/Home';
import ProductPage from '../pages/Products/ProductPage';
import ProductDetail from '../pages/Products/ProductDetail';
import PostPage from '../pages/Posts/PostPage';
import PostDetail from '../pages/Posts/PostDetail';
import CartPage from '../pages/Cart/CartPage';
import CheckoutPage from '../pages/Checkout/CheckoutPage';
import Login from '../pages/Auth/Login';
import Register from '../pages/Auth/Register';
import Profile from '../pages/User/Profile';
import NotFound from '../pages/NotFound';
import CategoryPage from '../pages/Categories/CategoryPage';
import CategoryProductPage from '../pages/CategoryProducts/CategoryProductPage';
import OrderPage from '../pages/Orders/OrderPage';
import OrderDetailPage from '../pages/Orders/OrderDetailPage';
import OrderSuccess from '../pages/Orders/OrderSuccess';
import ProductByCategory from '../pages/Products/ProductByCategory';
import PostByCategory from '../pages/Posts/PostByCategory';

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/shop" element={<ProductPage />} />
      <Route path="/product/:id" element={<ProductDetail />} />
      <Route path="/products/category/:categoryId" element={<ProductByCategory />} />
      
      <Route path="/blog" element={<PostPage />} />
      <Route path="/blog/:id" element={<PostDetail />} />
      <Route path="/posts/category/:categoryId" element={<PostByCategory />} />
      
      <Route path="/categories" element={<CategoryPage />} />
      <Route path="/category-products" element={<CategoryProductPage />} />
      
      <Route path="/cart" element={<CartPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/order/success" element={<OrderSuccess />} />
      <Route path="/orders" element={<OrderPage />} />
      <Route path="/orders/:id" element={<OrderDetailPage />} />
      
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/profile" element={<Profile />} />
      
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
