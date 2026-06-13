import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { motion } from 'framer-motion';

export default function PortfolioOverviewChart({ stocks }) {
  const chartData = useMemo(() => {
    const timeline = ['2002', '2007', 'Current'];
    return timeline.map((year) => {
      const total = stocks.reduce((sum, stock) => {
        const value = year === '2002'
          ? stock.price_2002
          : year === '2007'
          ? stock.price_2007
          : stock.initial_price;
        return sum + (value || 0);
      }, 0);
      const average = stocks.length ? total / stocks.length : 0;
      return { year, average: Number(average.toFixed(2)) };
    });
  }, [stocks]);

  return (
    <motion.div
      className="chart-card"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      <div className="chart-header">
        <p>Portfolio Overview</p>
        <h3>Average price movement</h3>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={chartData} margin={{ top: 8, right: 16, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id="colorAverage" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.55} />
              <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.08} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(148,163,184,0.12)" strokeDasharray="3 3" />
          <XAxis dataKey="year" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" tickFormatter={(value) => `$${value}`} />
          <Tooltip formatter={(value) => [`$${value}`, 'Avg price']} />
          <Area type="monotone" dataKey="average" stroke="#38bdf8" fill="url(#colorAverage)" strokeWidth={3} />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
