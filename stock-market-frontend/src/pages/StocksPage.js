import React, { useState } from 'react';
import Nav from '../components/Nav';
import Dashboard from '../components/Dashboard';
import StockCard from '../components/StockCard';
import StockModal from '../components/StockModal';
import PortfolioOverviewChart from '../components/PortfolioOverviewChart';
import TopStocksChart from '../components/TopStocksChart';
import StockGrowthChart from '../components/StockGrowthChart';
import useStocks from '../hooks/useStocks';
import { addToWatchlist as apiAdd } from '../services/api';
import { ToastContainer, toast } from 'react-toastify';

export default function StocksPage() {
  const { stocks, watchlist, loading, reload } = useStocks();
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  const handleAdd = async (stock) => {
    try {
      const res = await apiAdd(stock._id);
      if (res.message === 'Added to watchlist') toast.success('Added');
      else if (res.message === 'Already in watchlist') toast.info('Already exists');
      reload();
    } catch (e) { toast.error('Failed'); }
  };

  const filtered = stocks.filter((s) => s.company.toLowerCase().includes(search.toLowerCase()) || s.symbol.toLowerCase().includes(search.toLowerCase()));

  const avgPrice = stocks.length ? (stocks.reduce((a,b) => a + (b.initial_price||0),0) / stocks.length).toFixed(2) : '0.00';

  return (
    <div>
      <Nav />
      <main className="main-content">
        <header className="page-header">
          <div>
            <p className="eyebrow">Portfolio Dashboard</p>
            <h1>Stock Market Performance</h1>
            <p className="subtext">Track holdings, discover opportunities, and manage your watchlist with confidence.</p>
          </div>
          <div className="search-bar">
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search companies or symbols" />
          </div>
        </header>

        <Dashboard total={stocks.length} watchlistCount={watchlist.length} avgPrice={`$${avgPrice}`} topStock={stocks[0]} />

        <section className="chart-grid">
          <PortfolioOverviewChart stocks={stocks} />
          <TopStocksChart stocks={stocks} />
          <StockGrowthChart stocks={stocks} />
        </section>

        <section className="cards-grid">
          {loading ? <p>Loading...</p> : (
            filtered.map((stock) => (
              <StockCard key={stock._id} stock={stock} onAdd={handleAdd} onSelect={setSelected} inWatchlist={watchlist.some(w => w.stockId?._id === stock._id)} />
            ))
          )}
        </section>

        <ToastContainer position="top-right" autoClose={2200} hideProgressBar theme="dark" />

        <StockModal stock={selected} onClose={() => setSelected(null)} />
      </main>
    </div>
  );
}
