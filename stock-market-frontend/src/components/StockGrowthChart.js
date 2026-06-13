import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { motion } from 'framer-motion';

export default function StockGrowthChart({ stocks }) {
  const data = useMemo(() => {
    const latest = stocks.slice(0, 5);
    return latest.map((stock) => ({
      symbol: stock.symbol,
      growth: stock.price_2002 ? ((stock.price_2007 - stock.price_2002) / stock.price_2002) * 100 : 0,
    }));
  }, [stocks]);

  return (
    <motion.div className="chart-card" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: 'easeOut', delay: 0.12 }}>
      <div className="chart-header">
        <p>Stock Growth</p>
        <h3>2002 → 2007 performance</h3>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data} margin={{ top: 8, right: 16, left: -16, bottom: 0 }}>
          <CartesianGrid stroke="rgba(148,163,184,0.12)" strokeDasharray="3 3" />
          <XAxis dataKey="symbol" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" tickFormatter={(value) => `${value.toFixed(0)}%`} />
          <Tooltip formatter={(value) => [`${value.toFixed(2)}%`, 'Growth']} />
          <Line type="monotone" dataKey="growth" stroke="#38bdf8" strokeWidth={3} dot={{ fill: '#38bdf8' }} />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
