import React from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts';

export const SimpleLine = ({ data = [] }) => (
  <ResponsiveContainer width="100%" height={220}>
    <LineChart data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="value" stroke="#38bdf8" strokeWidth={2} dot={false} />
    </LineChart>
  </ResponsiveContainer>
);

export default SimpleLine;
