import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
});

export const getStocks = () => api.get('/stocks').then((r) => r.data);
export const getWatchlist = () => api.get('/watchlist').then((r) => r.data);
export const addToWatchlist = (stockId) => api.post('/watchlist', { stockId }).then((r) => r.data);
export const removeFromWatchlist = (id) => api.delete(`/watchlist/${id}`).then((r) => r.data);

export default api;
