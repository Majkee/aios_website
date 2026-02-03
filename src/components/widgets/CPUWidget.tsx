import React, { useState, useEffect, useRef } from 'react';
import ProgressBar from './ProgressBar';

const CPUWidget: React.FC = () => {
  const [usage, setUsage] = useState(23);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    // Simulate CPU fluctuation between 15-35%
    intervalRef.current = window.setInterval(() => {
      setUsage((prev) => {
        const delta = (Math.random() - 0.5) * 8;
        const newValue = prev + delta;
        return Math.min(35, Math.max(15, newValue));
      });
    }, 2000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return (
    <div className="widget">
      <span className="widget__label">CPU</span>
      <ProgressBar value={usage} variant="cpu" />
      <span className="widget__value">{Math.round(usage)}%</span>
    </div>
  );
};

export default CPUWidget;
