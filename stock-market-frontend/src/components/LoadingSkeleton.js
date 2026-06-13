import React from 'react';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

export const CardSkeleton = () => (
  <div style={{ padding: 16 }}>
    <Skeleton height={20} width={180} />
    <div style={{ height: 12 }} />
    <Skeleton height={120} />
  </div>
);

export default CardSkeleton;
