import { useState, useEffect } from 'react';
import * as api from '../services/api';

export default function useStocks() {
  const [stocks, setStocks] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const [s, w] = await Promise.all([api.getStocks(), api.getWatchlist()]);
      setStocks(s);
      setWatchlist(w);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  return {
    stocks,
    watchlist,
    loading,
    error,
    reload: load,
  };
}
