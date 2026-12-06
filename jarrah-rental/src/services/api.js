const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/$/, '');
const TOKEN_KEY = 'jarrah_token';

const request = async (path, options = {}) => {
  const token = localStorage.getItem(TOKEN_KEY);
  const headers = { ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...options.headers };
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_BASE_URL}${path}`, { ...options, headers });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload.message || 'The request could not be completed.');
  return payload;
};

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const saveToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

export const signup = async (data) => request('/auth/signup', { method: 'POST', body: JSON.stringify(data) });
export const login = async (data) => request('/auth/login', { method: 'POST', body: JSON.stringify(data) });
export const getMe = async () => request('/auth/me');

export const getCars = async (params = {}) => {
  const query = new URLSearchParams(Object.entries(params).filter(([, value]) => value && value !== 'all')).toString();
  const result = await request(`/cars${query ? `?${query}` : ''}`);
  return result.data;
};
export const createCar = async (data) => request('/cars', { method: 'POST', body: JSON.stringify(data) });
export const updateCar = async (id, data) => request(`/cars/${id}`, { method: 'PUT', body: JSON.stringify(data) });
export const deleteCar = async (id) => request(`/cars/${id}`, { method: 'DELETE' });

export const createBooking = async (data) => request('/bookings', { method: 'POST', body: JSON.stringify(data) });
export const getBookings = async () => {
  const result = await request('/bookings');
  return result.data;
};
export const updateBooking = async (id, data) => request(`/bookings/${id}`, { method: 'PUT', body: JSON.stringify(data) });
export const cancelBooking = async (id) => request(`/bookings/${id}`, { method: 'DELETE' });

export const sendContact = async (data) => request('/contacts', { method: 'POST', body: JSON.stringify(data) });

export const getUsers = async () => {
  const result = await request('/users');
  return result.data;
};
