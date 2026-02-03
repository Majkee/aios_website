import React, { useState, useEffect, useRef } from 'react';
import ProgressBar from './ProgressBar';

const MemoryWidget: React.FC = () => {
  const [usage, setUsage] = useState(51);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    // Simulate memory slowly drifting 48-54%
    intervalRef.current = window.setInterval(() => {
      setUsage((prev) => {
        const delta = (Math.random() - 0.5) * 2;
        const newValue = prev + delta;
        return Math.min(54, Math.max(48, newValue));
      });
    }, 3000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const usedGB = ((usage / 100) * 16).toFixed(1);

  return (
    <div className="widget">
      <span className="widget__label">Memory</span>
      <ProgressBar value={usage} variant="memory" />
      <span className="widget__value">{usedGB}/16 GB</span>
    </div>
  );
};

export default MemoryWidget;
