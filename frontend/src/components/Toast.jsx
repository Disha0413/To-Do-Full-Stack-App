const Toast = ({ message, type = 'error', onClose }) => {
  if (!message) return null;
  return (
    <div className={`toast toast-${type}`} role="alert">
      <span className="toast-icon">{type === 'error' ? '⚠️' : '✅'}</span>
      <span className="toast-message">{message}</span>
      <button className="toast-close" onClick={onClose}>✕</button>
    </div>
  );
};
export default Toast;