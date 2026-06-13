import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { motion } from 'framer-motion';

export default function TopStocksChart({ stocks }) {
  const data = useMemo(() => {
    return stocks
      .map((stock) => ({
        symbol: stock.symbol,
        growth: stock.price_2002 ? ((stock.price_2007 - stock.price_2002) / stock.price_2002) * 100 : 0,
      }))
      .sort((a, b) => b.growth - a.growth)
      .slice(0, 5);
  }, [stocks]);

  return (
    <motion.div className="chart-card" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: 'easeOut', delay: 0.06 }}>
      <div className="chart-header">
        <p>Top Stocks</p>
        <h3>Best performers</h3>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} margin={{ top: 8, right: 16, left: -24, bottom: 0 }}>
          <CartesianGrid stroke="rgba(148,163,184,0.12)" strokeDasharray="3 3" />
          <XAxis dataKey="symbol" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" tickFormatter={(value) => `${value.toFixed(0)}%`} />
          <Tooltip formatter={(value) => [`${value.toFixed(2)}%`, 'Growth']} />
          <Bar dataKey="growth" fill="#38bdf8" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
