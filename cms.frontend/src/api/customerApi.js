import axiosClient from './axiosClient';

export const customerApi = {
  getById: (id) => {
    return axiosClient.get(`/customers/${id}`);
  },
  update: (id, data) => {
    // data: { fullName, email, phone, address, password }
    return axiosClient.put(`/customers/${id}`, data);
  }
};

export default customerApi;
