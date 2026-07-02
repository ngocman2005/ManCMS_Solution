import axiosClient from './axiosClient';

export const categoryProductApi = {
  getAll: () => {
    return axiosClient.get('/categoriesproducts');
  }
};

export default categoryProductApi;
