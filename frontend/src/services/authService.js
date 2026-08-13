import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';
const TOKEN_KEY = 'learning_app_token';

export const signup = async ({ name, email, password }) => {
  const response = await axios.post(`${API_BASE}/auth/register`, {
    name,
    email,
    password,
  });

  return response.data;
};

export const login = async ({ email, password, rememberMe }) => {
  const response = await axios.post(`${API_BASE}/auth/login`, {
    email,
    password,
  });

  const { token } = response.data;
  if (!token) {
    throw new Error('Login failed. No token received.');
  }

  const storage = rememberMe ? localStorage : sessionStorage;
  storage.setItem(TOKEN_KEY, token);
  return token;
};

export const logout = () => {
  localStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(TOKEN_KEY);
};

export const getToken = () => {
  return sessionStorage.getItem(TOKEN_KEY) || localStorage.getItem(TOKEN_KEY);
};

export const isAuthenticated = () => {
  return Boolean(getToken());
};

export const authHeaders = () => {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const getProfile = async () => {
  const response = await axios.get(`${API_BASE}/auth/profile`, {
    headers: authHeaders(),
  });
  return response.data;
};
