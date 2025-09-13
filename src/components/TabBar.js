import React from "react";
import SettingsDropdown from "./SettingsDropdown";

const TabBar = ({
  activeTab,
  setActiveTab,
  tabCounts,
  visibleTabs,
  onSettingsClick,
  showSettings,
  settingsRef,
  setVisibleTabs,
}) => {
  const tabs = [
    { name: "All", icon: null, visible: true },
    {
      name: "Files",
      icon: (
        <svg
          className="tab-icon"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      ),
      visible: visibleTabs.Files,
    },
    {
      name: "People",
      icon: (
        <svg
          className="tab-icon"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          />
        </svg>
      ),
      visible: visibleTabs.People,
    },
    {
      name: "Chats",
      icon: (
        <svg
          className="tab-icon"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
      ),
      visible: visibleTabs.Chats,
    },
    {
      name: "Lists",
      icon: (
        <svg
          className="tab-icon"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 10h16M4 14h16M4 18h16"
          />
        </svg>
      ),
      visible: visibleTabs.Lists,
    },
  ];

  return (
    <div className="tab-bar">
      <div className="tabs">
        {tabs
          .filter((tab) => tab.visible)
          .map((tab) => (
            <button
              key={tab.name}
              className={`tab ${activeTab === tab.name ? "active" : ""}`}
              onClick={() => setActiveTab(tab.name)}
            >
              {tab.icon}
              <span>{tab.name}</span>
              <span className="tab-count">{tabCounts[tab.name] || 0}</span>
            </button>
          ))}
      </div>
      <div style={{ position: "relative", paddingLeft: "10px" }} id={"settings-button"}>
        <button
          id={"settings-button"}
          className={`settings-button ${showSettings ? "active" : ""}`}
          onClick={onSettingsClick}
        >
          <svg
            id={"settings-button"}
            className="settings-icon"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              id={"settings-button"}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
        </button>

        {showSettings && (
          <SettingsDropdown
            ref={settingsRef}
            visibleTabs={visibleTabs}
            setVisibleTabs={setVisibleTabs}
            onClose={() => onSettingsClick()}
          />
        )}
      </div>
    </div>
  );
};

export default TabBar;
