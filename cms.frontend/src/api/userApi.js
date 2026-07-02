import axiosClient from './axiosClient';

export const userApi = {
  getProfile: (id) => {
    return axiosClient.get(`/customers/${id}`);
  },
  updateProfile: (id, data) => {
    // data: { fullName, email, phone, address, password }
    return axiosClient.put(`/customers/${id}`, data);
  }
};

export default userApi;
