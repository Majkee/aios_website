import React from 'react';
import ProgressBar from './ProgressBar';

const DiskWidget: React.FC = () => {
  // Static disk usage
  const usedGB = 260;
  const totalGB = 500;
  const percentage = (usedGB / totalGB) * 100;

  return (
    <div className="widget">
      <span className="widget__label">Disk</span>
      <ProgressBar value={percentage} variant="disk" />
      <span className="widget__value">{usedGB}/{totalGB} GB</span>
    </div>
  );
};

export default DiskWidget;
