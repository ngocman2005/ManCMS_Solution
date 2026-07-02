import axiosClient from './axiosClient';

export const bannerApi = {
  getAll: () => {
    return axiosClient.get('/banners');
  }
};

export default bannerApi;
