import './UIComponents.css';

export const LoadingSpinner = () => (
  <div className="loading-container">
    <div className="spinner"></div>
    <p>Loading...</p>
  </div>
);

export const EmptyState = ({ message, icon = "📋" }) => (
  <div className="empty-state">
    <div className="empty-icon">{icon}</div>
    <p>{message}</p>
  </div>
);

export const ErrorMessage = ({ message, onRetry }) => (
  <div className="error-message">
    <div className="error-icon">⚠️</div>
    <p>{message}</p>
    {onRetry && (
      <button onClick={onRetry} className="retry-btn">
        Try Again
      </button>
    )}
  </div>
);