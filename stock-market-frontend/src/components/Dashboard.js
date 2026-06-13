import React from 'react';

export default function Dashboard({ total, watchlistCount, avgPrice, topStock }) {
  return (
    <section className="dashboard-grid">
      <article className="stat-card">
        <p>Total Stocks</p>
        <strong>{total}</strong>
      </article>
      <article className="stat-card">
        <p>Watchlist Count</p>
        <strong>{watchlistCount}</strong>
      </article>
      <article className="stat-card">
        <p>Average Stock Price</p>
        <strong>{avgPrice}</strong>
      </article>
      <article className="stat-card">
        <p>Top Performing Stock</p>
        <strong>{topStock ? topStock.symbol : '—'}</strong>
      </article>
    </section>
  );
}
