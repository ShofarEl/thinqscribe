import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { API_CONFIG } from '../config/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Configure axios with centralized API config
  useEffect(() => {
    axios.defaults.baseURL = API_CONFIG.baseURL;
    axios.defaults.timeout = API_CONFIG.timeout;
    axios.defaults.withCredentials = API_CONFIG.withCredentials;

    // Add request interceptor for token
    const requestInterceptor = axios.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Add response interceptor for error handling
    const responseInterceptor = axios.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          // Token expired or invalid
          localStorage.removeItem('token');
          delete axios.defaults.headers.common['Authorization'];
          setUser(null);
          // Optionally redirect to login
        }
        return Promise.reject(error);
      }
    );

    return () => {
      axios.interceptors.request.eject(requestInterceptor);
      axios.interceptors.response.eject(responseInterceptor);
    };
  }, []);

  // Set auth token from localStorage on mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      checkAuth();
    } else {
      setLoading(false);
    }
  }, []);

  const checkAuth = async () => {
    try {
      const response = await axios.get('/api/auth/me');
      setUser(response.data.user);
    } catch (error) {
      console.error('Auth check failed:', error.message);
      localStorage.removeItem('token');
      delete axios.defaults.headers.common['Authorization'];
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const response = await axios.post('/api/auth/login', { email, password });
      const { token, user } = response.data;
      
      localStorage.setItem('token', token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      setUser(user);
      
      toast.success('Login successful!');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Login failed';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const signup = async (name, email, password) => {
    try {
      const response = await axios.post('/api/auth/signup', { name, email, password });
      const { token, user } = response.data;
      
      localStorage.setItem('token', token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      setUser(user);
      
      toast.success('Account created successfully!');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Could not create your account. Try again.';
      return { success: false, error: message };
    }
  };

  const clearSession = () => {
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
  };

  const requestPasswordReset = async (email) => {
    try {
      await axios.post('/api/auth/forgot-password', { email });
      return { success: true };
    } catch (error) {
      return { success: false, error: error.response?.data?.message || 'Could not request a reset link. Try again.' };
    }
  };

  const resetPassword = async (token, password) => {
    try {
      await axios.post('/api/auth/reset-password', { token, password });
      clearSession();
      return { success: true };
    } catch (error) {
      return { success: false, error: error.response?.data?.message || 'Could not reset your password. Try again.' };
    }
  };

  const changePassword = async (currentPassword, password) => {
    try {
      const response = await axios.post('/api/auth/change-password', { currentPassword, password });
      const { token } = response.data;
      localStorage.setItem('token', token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      toast.success('Password updated');
      return { success: true };
    } catch (error) {
      return { success: false, error: error.response?.data?.message || 'Could not change your password. Try again.' };
    }
  };

  const verifyEmail = async (token) => {
    try {
      await axios.post('/api/auth/verify-email', { token });
      if (localStorage.getItem('token')) await checkAuth();
      return { success: true };
    } catch (error) {
      return { success: false, error: error.response?.data?.message || 'Could not confirm your email. Try again.' };
    }
  };

  const resendVerification = async () => {
    try {
      const response = await axios.post('/api/auth/resend-verification');
      return { success: true, message: response.data.message };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Could not request a confirmation link. Try again.' };
    }
  };

  const logout = () => {
    clearSession();
    toast.success('Logged out successfully');
  };

  const value = {
    user,
    loading,
    login,
    signup,
    requestPasswordReset,
    resetPassword,
    changePassword,
    verifyEmail,
    resendVerification,
    logout,
    apiUrl: API_CONFIG.baseURL
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
