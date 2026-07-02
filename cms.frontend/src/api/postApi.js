import axiosClient from './axiosClient';

export const postApi = {
  getAll: () => {
    return axiosClient.get('/posts');
  },
  getById: (id) => {
    return axiosClient.get(`/posts/${id}`);
  },
  getByCategory: (categoryId) => {
    return axiosClient.get(`/posts/category/${categoryId}`);
  }
};

export default postApi;
