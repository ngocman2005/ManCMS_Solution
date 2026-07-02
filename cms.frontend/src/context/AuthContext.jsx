import React, { createContext, useState, useEffect, useContext } from 'react';
import authApi from '../api/authApi';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load session from localStorage on start
    try {
      const storedUser = localStorage.getItem('smash_user');
      const storedToken = localStorage.getItem('smash_token');
      if (storedUser && storedToken) {
        setUser(JSON.parse(storedUser));
        setToken(storedToken);
      }
    } catch (e) {
      console.error('Failed to load auth session:', e);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    try {
      const response = await authApi.customerLogin({ email, password });
      // response structure: { message, data: { id, fullName, email } }
      if (response && response.data) {
        const loggedUser = response.data;
        // Generate a mock JWT client-side since the backend controller returns no token but we require a session
        const mockToken = 'mock_jwt_token_' + loggedUser.id + '_' + Date.now();
        
        setUser(loggedUser);
        setToken(mockToken);
        localStorage.setItem('smash_user', JSON.stringify(loggedUser));
        localStorage.setItem('smash_token', mockToken);
        return { success: true, user: loggedUser };
      }
      return { success: false, message: 'Đăng nhập không thành công' };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, message: error.message || 'Đăng nhập không thành công' };
    }
  };

  const register = async (fullName, email, password, phone, address) => {
    try {
      const response = await authApi.customerRegister({ fullName, email, password, phone, address });
      if (response && response.data) {
        const newUser = response.data;
        const mockToken = 'mock_jwt_token_' + newUser.id + '_' + Date.now();
        
        setUser(newUser);
        setToken(mockToken);
        localStorage.setItem('smash_user', JSON.stringify(newUser));
        localStorage.setItem('smash_token', mockToken);
        return { success: true, user: newUser };
      }
      return { success: false, message: 'Đăng ký không thành công' };
    } catch (error) {
      console.error('Register error:', error);
      return { success: false, message: error.message || 'Đăng ký không thành công' };
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('smash_user');
    localStorage.removeItem('smash_token');
  };

  const updateLocalUser = (updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem('smash_user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, updateLocalUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
