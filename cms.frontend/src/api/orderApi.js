import axiosClient from './axiosClient';

export const orderApi = {
  createOrder: (data) => {
    // data: { customerId, notes }
    return axiosClient.post('/orders', data);
  },
  getOrderDetails: (orderId) => {
    return axiosClient.get(`/Order/Details/${orderId}`);
  }
};

export default orderApi;
