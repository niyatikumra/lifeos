import React from 'react';
import './SummaryCard.css';

const SummaryCard = ({ title, value, trend }) => {
  // Determine if trend is positive or negative for styling
  const isPositive = trend && trend.startsWith('+');
  
  return (
    <div className="summary-card">
      <div className="card-header">
        <h4>{title}</h4>
        {trend && (
          <span className={`trend-badge ${isPositive ? 'up' : 'down'}`}>
            {trend}
          </span>
        )}
      </div>
      <div className="card-value">{value}</div>
    </div>
  );
};

export default SummaryCard;