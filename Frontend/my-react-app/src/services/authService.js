
import { apiClient } from './api.js';
import { storage } from './storage.js';
import { API_ENDPOINTS, ERROR_MESSAGES } from '../utils/constants.js';

export const authService = {
  async login(credentials) {
    try {
      const response = await apiClient.post(API_ENDPOINTS.LOGIN, credentials);
      
      if (response.success && response.result && response.result.token) {
        storage.setToken(response.result.token);
        
        const userData = {
          username: credentials.username,
          authenticated: response.result.authenticated,
        };
        storage.setUser(userData);
        
        return response;
      } else {
        throw new Error(response.message || ERROR_MESSAGES.LOGIN_FAILED);
      }
      
    } catch (error) {
      storage.clearAuth();
      throw error;
    }
  },

    async logout() {
    const token = storage.getToken();
    
    if (!token) {
      storage.clearAuth();
      return;
    }

    try {
      // Gửi token trong body như Postman
      await apiClient.post(API_ENDPOINTS.LOGOUT, {
        token: token
      });
      
    } catch (error) {
      // Vẫn log lỗi nhưng không quan trọng
      console.warn('Logout API warning:', error.message);
    } finally {
      // Luôn clear auth data
      storage.clearAuth();
    }
  },

  getCurrentUser() {
    return storage.getUser();
  },

  isAuthenticated() {
    const token = storage.getToken();
    if (!token) return false;

    try {
      const user = this.getCurrentUser();
      return user && user.authenticated !== false;
    } catch (error) {
      return false;
    }
  },

  getToken() {
    return storage.getToken();
  }
};