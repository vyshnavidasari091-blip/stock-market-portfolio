import axios from 'axios';

const mockStocks = [
  { _id: '1', company: '3M', description: '3M, based in Minnesota, may be best known for its Scotch tape and Post-It Notes.', initial_price: 44.28, price_2002: 56.27, price_2007: 95.85, symbol: 'MMM' },
  { _id: '2', company: 'Amazon.com', description: 'Amazon.com, Inc. is an online retailer in North America and internationally.', initial_price: 89.38, price_2002: 17.01, price_2007: 93.43, symbol: 'AMZN' },
  { _id: '3', company: 'Campbell Soup', description: 'Campbell Soup is a worldwide food company.', initial_price: 37.0, price_2002: 22.27, price_2007: 36.4, symbol: 'CPB' },
  { _id: '4', company: 'Disney', description: 'The Walt Disney Company, founded in 1923, is a worldwide entertainment company.', initial_price: 40.68, price_2002: 15.24, price_2007: 35.47, symbol: 'DIS' },
  { _id: '5', company: 'Dow Chemical', description: 'The Dow Chemical Company manufactures raw materials.', initial_price: 38.83, price_2002: 27.65, price_2007: 44.67, symbol: 'DOW' },
  { _id: '6', company: 'Exxon Mobil', description: 'Exxon Mobil engages in the exploration and production of crude oil.', initial_price: 39.0, price_2002: 32.82, price_2007: 91.36, symbol: 'XOM' },
  { _id: '7', company: 'Ford', description: 'Ford Motor Co. develops, manufactures, sells and services vehicles.', initial_price: 27.34, price_2002: 9.63, price_2007: 8.37, symbol: 'F' },
  { _id: '8', company: 'The Gap', description: 'The Gap, Inc. sells retail clothing, accessories and personal care products.', initial_price: 46.0, price_2002: 11.56, price_2007: 18.9, symbol: 'GPS' },
  { _id: '9', company: 'General Mills', description: 'General Mills manufactures and sells consumer foods worldwide.', initial_price: 15.59, price_2002: 22.1, price_2007: 28.76, symbol: 'GIS' },
  { _id: '10', company: 'Hewlett Packard', description: 'Hewlett-Packard designs and sells products and technologies.', initial_price: 66.28, price_2002: 12.03, price_2007: 50.9, symbol: 'HPQ' },
  { _id: '11', company: 'IBM', description: 'IBM is an international IT company.', initial_price: 118.37, price_2002: 60.36, price_2007: 116.3, symbol: 'IBM' },
  { _id: '12', company: 'Johnson & Johnson', description: 'Johnson & Johnson develops and manufactures health care products.', initial_price: 35.13, price_2002: 52.3, price_2007: 66.25, symbol: 'JNJ' },
  { _id: '13', company: 'Microsoft', description: 'Microsoft develops, manufactures, licenses software products.', initial_price: 55.72, price_2002: 22.62, price_2007: 29.84, symbol: 'MSFT' },
  { _id: '14', company: 'Monsanto', description: 'Monsanto provides agricultural products for farmers.', initial_price: 11.47, price_2002: 7.2, price_2007: 86.93, symbol: 'MO' },
  { _id: '15', company: 'PepsiCo', description: 'PepsiCo manufactures, markets, and sells foods and beverages.', initial_price: 34.13, price_2002: 36.69, price_2007: 73.74, symbol: 'PEP' },
  { _id: '16', company: 'Starbucks', description: 'Starbucks provides specialty coffee and tea beverages.', initial_price: 6.23, price_2002: 10.5, price_2007: 26.84, symbol: 'SBUX' },
  { _id: '17', company: 'Texas Instruments', description: 'Texas Instruments designs and sells semiconductors.', initial_price: 53.88, price_2002: 15.58, price_2007: 36.54, symbol: 'TXN' },
  { _id: '18', company: 'Time Warner', description: 'Time Warner is a media and entertainment company.', initial_price: 221.25, price_2002: 36.36, price_2007: 57.18, symbol: 'TWX' },
  { _id: '19', company: 'United Health', description: 'UnitedHealth Group provides healthcare services.', initial_price: 7.66, price_2002: 21.85, price_2007: 47.7, symbol: 'UNH' },
  { _id: '20', company: 'Walmart', description: 'Walmart operates retail stores and warehouse clubs worldwide.', initial_price: 56.5, price_2002: 50.51, price_2007: 47.53, symbol: 'WMT' },
  { _id: '21', company: 'Whirlpool', description: 'Whirlpool manufactures and sells home appliances worldwide.', initial_price: 58.25, price_2002: 46.82, price_2007: 94.29, symbol: 'WHR' },
  { _id: '22', company: 'Xerox', description: 'Xerox develops, manufactures, and markets document equipment.', initial_price: 20.87, price_2002: 5.26, price_2007: 17.54, symbol: 'XRX' }
];

let watchlist = [];

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
});

// Fallback functions for mock data (GitHub Pages)
const getStocksMock = () => Promise.resolve(mockStocks);
const getWatchlistMock = () => Promise.resolve(watchlist);
const addToWatchlistMock = (stockId) => {
  const stock = mockStocks.find(s => s._id === stockId);
  if (stock) {
    const existing = watchlist.find(w => w.stockId._id === stockId || w.stockId === stockId);
    if (existing) {
      return Promise.resolve({ message: 'Already in watchlist' });
    }
    watchlist.push({ _id: `w${Date.now()}`, stockId: stock });
    return Promise.resolve({ message: 'Added to watchlist' });
  }
  return Promise.reject(new Error('Stock not found'));
};
const removeFromWatchlistMock = (id) => {
  watchlist = watchlist.filter(w => w._id !== id);
  return Promise.resolve({ message: 'Removed from watchlist' });
};

// Try backend first, fallback to mock data
export const getStocks = () => 
  api.get('/stocks')
    .then((r) => r.data)
    .catch(() => getStocksMock());

export const getWatchlist = () => 
  api.get('/watchlist')
    .then((r) => r.data)
    .catch(() => getWatchlistMock());

export const addToWatchlist = (stockId) => 
  api.post('/watchlist', { stockId })
    .then((r) => r.data)
    .catch(() => addToWatchlistMock(stockId));

export const removeFromWatchlist = (id) => 
  api.delete(`/watchlist/${id}`)
    .then((r) => r.data)
    .catch(() => removeFromWatchlistMock(id));

export default api;
