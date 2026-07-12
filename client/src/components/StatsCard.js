import React from 'react';

const StatsCard = ({ label, value, change, icon = '📊', trend = 'neutral' }) => {
  return (
    <div className="stat-card">
      <div className="stat-label">
        <span style={{ marginRight: '8px' }}>{icon}</span>
        {label}
      </div>
      <div className="stat-value">{value}</div>
      {change && (
        <div className={`stat-change ${trend === 'positive' ? 'positive' : trend === 'negative' ? 'negative' : ''}`}>
          {trend === 'positive' ? '↑' : trend === 'negative' ? '↓' : '→'} {change}
        </div>
      )}
    </div>
  );
};

export default StatsCard;
