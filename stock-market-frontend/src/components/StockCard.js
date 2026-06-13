import React from 'react';
import classNames from 'classnames';

export default function StockCard({ stock, onAdd, onSelect, inWatchlist }) {
  const growth = stock.price_2002 ? ((stock.price_2007 - stock.price_2002) / stock.price_2002) * 100 : 0;
  return (
    <div className={classNames('stock-card')} onClick={() => onSelect(stock)}>
      <div className="card-heading">
        <div>
          <p className="company-name">{stock.company}</p>
          <p className="stock-symbol">{stock.symbol}</p>
        </div>
        <span className={`growth-pill ${growth >= 0 ? 'positive' : 'negative'}`}>
          {growth >= 0 ? '+' : ''}{growth.toFixed(2)}%
        </span>
      </div>

      <div className="card-body">
        <div className="price-block">
          <span className="label">Current Price</span>
          <strong>${stock.initial_price?.toFixed(2) ?? 'N/A'}</strong>
        </div>
        <div className="price-block">
          <span className="label">2007 Price</span>
          <strong>${stock.price_2007?.toFixed(2) ?? 'N/A'}</strong>
        </div>
      </div>

      <div className="card-actions">
        <button className="btn btn-primary" onClick={(e) => { e.stopPropagation(); onAdd(stock); }} disabled={inWatchlist}>
          {inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
        </button>
      </div>
    </div>
  );
}
