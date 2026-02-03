import React, { useState, useEffect, useRef } from 'react';
import { CPUWidget, MemoryWidget, DiskWidget } from '../widgets';

const WidgetsPanel: React.FC = () => {
  const [uptime, setUptime] = useState({ days: 3, hours: 14, minutes: 22 });
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    intervalRef.current = window.setInterval(() => {
      setUptime((prev) => {
        let { days, hours, minutes } = prev;
        minutes += 1;
        if (minutes >= 60) {
          minutes = 0;
          hours += 1;
        }
        if (hours >= 24) {
          hours = 0;
          days += 1;
        }
        return { days, hours, minutes };
      });
    }, 60000); // Update every minute

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const formatUptime = () => {
    const { days, hours, minutes } = uptime;
    return `${days}d ${hours}h ${minutes}m`;
  };

  return (
    <div className="panel">
      <div className="panel__header">
        <span className="panel__header-icon">📊</span>
        <span>System Status</span>
        <span style={{ marginLeft: 'auto', color: 'var(--green)', fontSize: 'var(--font-size-xs)' }}>
          ● Online
        </span>
      </div>
      <div className="panel__body">
        <div className="widgets">
          <CPUWidget />
          <MemoryWidget />
          <DiskWidget />
          <div className="widget">
            <span className="widget__label">Uptime</span>
            <span className="widget__value" style={{ flex: 1, textAlign: 'left', marginLeft: 'var(--spacing-sm)' }}>
              {formatUptime()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WidgetsPanel;
