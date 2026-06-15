import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import StocksPage from "./pages/StocksPage";
import WatchlistPage from "./pages/WatchlistPage";

function App() {
  return (
    <Router basename={process.env.PUBLIC_URL || "/"}>
      <Routes>
        <Route path="/" element={<Navigate to="/stocks" replace />} />
        <Route path="/stocks" element={<StocksPage />} />
        <Route path="/watchlist" element={<WatchlistPage />} />
      </Routes>
    </Router>
  );
}

export default App;
