import React, { forwardRef } from 'react';

const SettingsDropdown = forwardRef(({ visibleTabs, setVisibleTabs, onClose }, ref) => {
  const handleToggle = (tabName) => {
    setVisibleTabs(prev => ({
      ...prev,
      [tabName]: !prev[tabName]
    }));
  };

  const tabOptions = [
    {
      name: 'Files',
      icon: (
        <svg className="option-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      )
    },
    {
      name: 'People',
      icon: (
        <svg className="option-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      )
    },
    {
      name: 'Chats',
      icon: (
        <svg className="option-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      )
    },
    {
      name: 'Lists',
      icon: (
        <svg className="option-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
        </svg>
      )
    }
  ];

  return (
    <div ref={ref} className="settings-dropdown">
      <div className="settings-options">
        {tabOptions.map((option) => (
          <div key={option.name} className="settings-option">
            <div className="option-label">
              {option.icon}
              <span>{option.name}</span>
            </div>
            <div 
              className={`toggle-switch ${visibleTabs[option.name] ? 'active' : ''}`}
              onClick={() => handleToggle(option.name)}
            />
          </div>
        ))}
      </div>
    </div>
  );
});

SettingsDropdown.displayName = 'SettingsDropdown';

export default SettingsDropdown;
