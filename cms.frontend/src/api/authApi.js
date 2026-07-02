import axiosClient from './axiosClient';

export const authApi = {
  customerLogin: (data) => {
    // data: { email, password }
    return axiosClient.post('/auth/customerlogin', data);
  },
  customerRegister: (data) => {
    // data: { fullName, email, password, phone, address }
    return axiosClient.post('/auth/customerregister', data);
  }
};

export default authApi;
