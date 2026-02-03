import React from 'react';

interface ProgressBarProps {
  value: number;
  max?: number;
  variant?: 'cpu' | 'memory' | 'disk';
  showText?: boolean;
  className?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  variant = 'cpu',
  showText = false,
  className = '',
}) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className={`widget__bar ${className}`} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max}>
      <div
        className={`widget__bar-fill widget__bar-fill--${variant}`}
        style={{ width: `${percentage}%` }}
      />
      {showText && (
        <span className="widget__bar-text">{Math.round(percentage)}%</span>
      )}
    </div>
  );
};

export default ProgressBar;
