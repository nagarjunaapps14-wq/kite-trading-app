import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authApi = {
  getLoginUrl: () => api.get<{ loginUrl: string }>('/auth/login'),
  createSession: (request_token: string) =>
    api.post<{ access_token: string; user: string }>('/auth/session', { request_token }),
  getProfile: () => api.get('/auth/profile'),
};

export const portfolioApi = {
  getHoldings: () => api.get('/portfolio/holdings'),
  getPositions: () => api.get('/portfolio/positions'),
  getMargins: () => api.get('/portfolio/margins'),
};

export const ordersApi = {
  getOrders: () => api.get('/orders'),
  getTrades: () => api.get('/orders/trades'),
  placeOrder: (params: Record<string, unknown>) => api.post('/orders', params),
  cancelOrder: (variety: string, orderId: string) =>
    api.delete(`/orders/${variety}/${orderId}`),
};

export const marketApi = {
  getQuotes: (instruments: string[]) =>
    api.get('/market/quotes', { params: { instruments: instruments.join(',') } }),
  searchInstruments: (q: string) => api.get('/market/search', { params: { q } }),
  getHistoricalData: (token: number, from: string, to: string, interval = 'day') =>
    api.get(`/market/historical/${token}`, { params: { from, to, interval } }),
};

export default api;
