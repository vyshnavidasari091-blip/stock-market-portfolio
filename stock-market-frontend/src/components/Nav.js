import React from 'react';
import { NavLink } from 'react-router-dom';
import './Nav.css';

export default function Nav() {
  return (
    <nav className="site-nav">
      <div className="brand">FinTech Portfolio</div>
      <div className="nav-links">
        <NavLink to="/stocks" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Stocks
        </NavLink>
        <NavLink to="/watchlist" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Watchlist
        </NavLink>
      </div>
    </nav>
  );
}
