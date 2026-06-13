import React from 'react';

export default function StockModal({ stock, onClose }) {
  if (!stock) return null;
  const growth = stock.price_2002 ? ((stock.price_2007 - stock.price_2002) / stock.price_2002) * 100 : 0;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <p className="eyebrow">Stock Details</p>
            <h2>{stock.company}</h2>
            <p className="stock-symbol">{stock.symbol}</p>
          </div>
          <button type="button" className="close-button" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          <p className="modal-description">{stock.description || 'No description available.'}</p>
          <div className="modal-grid">
            <div>
              <p>Initial Price</p>
              <strong>${stock.initial_price?.toFixed(2) ?? 'N/A'}</strong>
            </div>
            <div>
              <p>2002 Price</p>
              <strong>${stock.price_2002?.toFixed(2) ?? 'N/A'}</strong>
            </div>
            <div>
              <p>2007 Price</p>
              <strong>${stock.price_2007?.toFixed(2) ?? 'N/A'}</strong>
            </div>
            <div>
              <p>Growth Percentage</p>
              <strong className={growth >= 0 ? 'positive' : 'negative'}>{growth.toFixed(2)}%</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
