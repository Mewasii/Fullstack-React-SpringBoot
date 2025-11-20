import { AUTH_TOKEN_KEY, USER_DATA_KEY } from '../utils/constants.js';

export const storage = {
  setToken(token) {
    localStorage.setItem(AUTH_TOKEN_KEY, token);
  },
  
  getToken() {
    return localStorage.getItem(AUTH_TOKEN_KEY);
  },
  
  removeToken() {
    localStorage.removeItem(AUTH_TOKEN_KEY);
  },

  setUser(userData) {
    localStorage.setItem(USER_DATA_KEY, JSON.stringify(userData));
  },
  
  getUser() {
    const user = localStorage.getItem(USER_DATA_KEY);
    return user ? JSON.parse(user) : null;
  },
  
  removeUser() {
    localStorage.removeItem(USER_DATA_KEY);
  },

  clearAuth() {
    this.removeToken();
    this.removeUser();
  }
};