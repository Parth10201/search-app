import React from 'react';

const SearchResults = ({ results, searchQuery }) => {
  const highlightText = (text, query) => {
    if (!query.trim()) return text;

    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    const parts = text.split(regex);

    return parts.map((part, index) =>
      regex.test(part) ? (
        <span key={index} className="highlight">{part}</span>
      ) : (
        part
      )
    );
  };
  const handleCopyLink = (item) => {
    // Simulate copying link to clipboard
    const link = `https://example.com/${item.type}/${item.id}`;
    navigator.clipboard.writeText(link).then(() => {
      console.log('Link copied to clipboard:', link);
    });
  };

  const handleOpenInNewTab = (item) => {
    // Simulate opening in new tab
    const link = `https://example.com/${item.type}/${item.id}`;
    window.open(link, '_blank');
  };

  const getStatusIndicator = (status) => {
    const statusMap = {
      'Active': 'status-active',
      'Unactivated': 'status-unactivated',
      'Inactive': 'status-inactive'
    };
    return statusMap[status] || 'status-inactive';
  };

  const getFileIcon = (fileName) => {
    const extension = fileName.split('.').pop().toLowerCase();
    
    if (['jpg', 'jpeg', 'png', 'gif', 'svg'].includes(extension)) {
      return (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      );
    }
    
    if (['mp4', 'avi', 'mov', 'wmv'].includes(extension)) {
      return (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      );
    }
    
    if (extension === 'folder' || !extension) {
      return (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
        </svg>
      );
    }
    
    return (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    );
  };

  if (!searchQuery.trim()) {
    return (
      <div className="empty-state">
        <div className="empty-state-text">Start typing to search</div>
        <div className="empty-state-subtext">Search for files, people, chats, and lists</div>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-text">No results found</div>
        <div className="empty-state-subtext">Try adjusting your search terms</div>
      </div>
    );
  }

  return (
    <div className="search-results">
      {results.map((item) => (
        <div key={`${item.type}-${item.id}`} className="result-item">
          {item.type === 'person' ? (
            <img src={item.avatar} alt={item.name} className="result-avatar" />
          ) : (
            <div className="result-icon">
              {getFileIcon(item.name)}
            </div>
          )}
          
          <div className="result-content">
            <div className="result-name">{highlightText(item.name, searchQuery)}</div>
            <div className="result-details">
              {item.type === 'person' && (
                <>
                  <div className={`status-indicator ${getStatusIndicator(item.status)}`}></div>
                  {item.status} {item.lastSeen && `${item.lastSeen}`}
                </>
              )}
              {item.type === 'file' && (
                <>
                  {item.location && `in ${item.location} • `}
                  {item.lastEdited && `Edited ${item.lastEdited}`}
                  {item.added && `Added ${item.added}`}
                  {item.fileCount && ` ${item.fileCount} Files`}
                </>
              )}
              {(item.type === 'chat' || item.type === 'list') && (
                <>
                  {item.location && `in ${item.location} • `}
                  {item.lastEdited && `Edited ${item.lastEdited}`}
                </>
              )}
            </div>
          </div>

          <div className="hover-actions">
            <button 
              className="action-button" 
              onClick={() => handleCopyLink(item)}
              title="Copy link"
            >
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </button>
            <button 
              className="action-button" 
              onClick={() => handleOpenInNewTab(item)}
              title="Open in new tab"
            >
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SearchResults;
