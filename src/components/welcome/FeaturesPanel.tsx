import React from 'react';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: '🗣️',
    title: 'Natural Language Commands',
    description: 'Just describe what you want. No syntax to memorize, no flags to remember.',
  },
  {
    icon: '📁',
    title: 'Smart File Operations',
    description: 'Find files by content, organize folders intelligently, analyze disk usage.',
  },
  {
    icon: '⚡',
    title: 'System Automation',
    description: 'Create powerful automations with simple recipes. Morning routines, backups, and more.',
  },
  {
    icon: '🔧',
    title: 'Extensible Skills',
    description: 'Add new capabilities through skills. Build your own or install from the community.',
  },
  {
    icon: '🔒',
    title: 'Privacy First',
    description: 'Your data stays local. Commands execute on your machine with your permissions.',
  },
  {
    icon: '🎯',
    title: 'Context Aware',
    description: 'AIOS understands your workflow context and suggests relevant actions.',
  },
];

const FeaturesPanel: React.FC = () => {
  return (
    <div className="panel">
      <div className="panel__header">
        <span className="panel__header-icon">✨</span>
        <span>What can AIOS do?</span>
      </div>
      <div className="panel__body">
        <div className="features">
          {features.map((feature) => (
            <div key={feature.title} className="feature">
              <span className="feature__icon" aria-hidden="true">{feature.icon}</span>
              <div className="feature__content">
                <h3 className="feature__title">{feature.title}</h3>
                <p className="feature__description">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturesPanel;
