import React from 'react';

export default function CoinChart({ change24h }) {
  const isPositive = parseFloat(change24h) >= 0;
  const points = isPositive 
    ? [50, 45, 48, 40, 42, 30, 35, 20, 25, 10]
    : [10, 20, 15, 25, 22, 35, 30, 45, 40, 50];

  const svgPath = points.map((p, i) => `${i * 15},${p}`).join(' L');

  return (
    <svg width="140" height="60" style={{ overflow: 'visible' }}>
      <path
        d={`M 0,${points[0]} L${svgPath}`}
        fill="none"
        stroke={isPositive ? 'var(--success)' : 'var(--danger)'}
        strokeWidth="2"
      />
    </svg>
  );
}