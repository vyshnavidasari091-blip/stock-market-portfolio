import React from 'react';
import Nav from '../components/Nav';
import useStocks from '../hooks/useStocks';
import { removeFromWatchlist as apiRemove } from '../services/api';
import { toast, ToastContainer } from 'react-toastify';

export default function WatchlistPage() {
  const { watchlist, loading, reload } = useStocks();

  const handleRemove = async (id) => {
    try {
      await apiRemove(id);
      toast.success('Removed');
      reload();
    } catch (e) { toast.error('Failed to remove'); }
  };

  return (
    <div>
      <Nav />
      <main className="main-content">
        <header className="page-header watchlist-header">
          <div>
            <p className="eyebrow">Watchlist</p>
            <h1>Saved Stocks</h1>
            <p className="subtext">Review and manage your curated stock selections.</p>
          </div>
        </header>

        <section className="cards-grid">
          {loading ? <p>Loading...</p> : (
            watchlist.length === 0 ? (
              <div className="empty-state">Your watchlist is empty.</div>
            ) : (
              watchlist.map(item => {
                const stock = item.stockId || item;
                return (
                  <div key={item._id} className="watchlist-card">
                    <div className="card-heading">
                      <div>
                        <p className="company-name">{stock.company}</p>
                        <p className="stock-symbol">{stock.symbol}</p>
                      </div>
                      <strong>${stock.initial_price?.toFixed(2) ?? 'N/A'}</strong>
                    </div>
                    <div className="card-actions">
                      <button className="btn btn-secondary" onClick={() => handleRemove(item._id)}>Remove</button>
                    </div>
                  </div>
                );
              })
            )
          )}
        </section>
        <ToastContainer position="top-right" autoClose={2200} hideProgressBar theme="dark" />
      </main>
    </div>
  );
}
