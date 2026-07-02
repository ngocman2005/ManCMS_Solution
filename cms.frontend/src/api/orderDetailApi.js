import axiosClient from './axiosClient';

export const orderDetailApi = {
  getByOrderId: (orderId) => {
    return axiosClient.get(`/Order/Details/${orderId}`);
  }
};

export default orderDetailApi;
