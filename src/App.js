import React, { useState, useMemo, useRef, useEffect } from "react";
import "./App.css";
import SearchBar from "./components/SearchBar";
import TabBar from "./components/TabBar";
import SearchResults from "./components/SearchResults";
import { mockData } from "./data/mockData";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const [showSettings, setShowSettings] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [visibleTabs, setVisibleTabs] = useState({
    Files: true,
    People: true,
    Chats: false,
    Lists: false,
  });

  const searchContainerRef = useRef(null);
  const settingsRef = useRef(null);

  // Handle click outside to close search container
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target)
      ) {
        setIsExpanded(false);
        setShowSettings(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Handle settings dropdown click outside
  useEffect(() => {
    const handleSettingsClickOutside = (event) => {
      if (
        settingsRef.current &&
        !settingsRef.current.contains(event.target) &&
        event.target.id !== "settings-button"
      ) {
        setShowSettings(false);
      }
    };

    if (showSettings) {
      document.addEventListener("mousedown", handleSettingsClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleSettingsClickOutside);
    };
  }, [showSettings]);

  const handleSearchBarClick = () => {
    setIsExpanded(true);
  };

  const handleSettingsToggle = () => {
    console.log("here!!");
    setShowSettings(!showSettings);
  };

  const filteredData = useMemo(() => {
    if (!searchQuery.trim()) return [];

    const query = searchQuery.toLowerCase();
    const results = [];

    // Filter people
    if (activeTab === "All" || activeTab === "People") {
      mockData.people
        .filter((person) => person.name.toLowerCase().includes(query))
        .forEach((person) => results.push({ ...person, type: "person" }));
    }

    // Filter files
    if (activeTab === "All" || activeTab === "Files") {
      mockData.files
        .filter((file) => file.name.toLowerCase().includes(query))
        .forEach((file) => results.push({ ...file, type: "file" }));
    }

    // Filter chats
    if (activeTab === "All" || activeTab === "Chats") {
      mockData.chats
        .filter((chat) => chat.name.toLowerCase().includes(query))
        .forEach((chat) => results.push({ ...chat, type: "chat" }));
    }

    // Filter lists
    if (activeTab === "All" || activeTab === "Lists") {
      mockData.lists
        .filter((list) => list.name.toLowerCase().includes(query))
        .forEach((list) => results.push({ ...list, type: "list" }));
    }

    return results;
  }, [searchQuery, activeTab]);

  const getTabCounts = () => {
    if (!searchQuery.trim())
      return { All: 0, Files: 0, People: 0, Chats: 0, Lists: 0 };

    const query = searchQuery.toLowerCase();
    const counts = {
      Files: mockData.files.filter((file) =>
        file.name.toLowerCase().includes(query)
      ).length,
      People: mockData.people.filter((person) =>
        person.name.toLowerCase().includes(query)
      ).length,
      Chats: mockData.chats.filter((chat) =>
        chat.name.toLowerCase().includes(query)
      ).length,
      Lists: mockData.lists.filter((list) =>
        list.name.toLowerCase().includes(query)
      ).length,
    };

    counts.All = counts.Files + counts.People + counts.Chats + counts.Lists;
    return counts;
  };

  return (
    <div className="App">
      <div
        ref={searchContainerRef}
        className={`search-container ${isExpanded ? "expanded" : ""}`}
      >
        <SearchBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onSearchBarClick={handleSearchBarClick}
          isExpanded={isExpanded}
        />

        {isExpanded && (
          <>
            <TabBar
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              tabCounts={getTabCounts()}
              visibleTabs={visibleTabs}
              onSettingsClick={handleSettingsToggle}
              showSettings={showSettings}
              settingsRef={settingsRef}
              setVisibleTabs={setVisibleTabs}
            />

            <SearchResults results={filteredData} searchQuery={searchQuery} />
          </>
        )}
      </div>
    </div>
  );
}

export default App;
