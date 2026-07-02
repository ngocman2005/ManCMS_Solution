import axiosClient from './axiosClient';

export const productApi = {
  getAll: () => {
    return axiosClient.get('/products');
  },
  getById: (id) => {
    return axiosClient.get(`/products/${id}`);
  },
  getByCategory: (categoryId) => {
    return axiosClient.get(`/products/categoryproduct/${categoryId}`);
  }
};

export default productApi;
