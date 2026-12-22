import React from 'react';
import { toast } from 'react-hot-toast';

/**
 * Trigger a toast notification.
 * @param {string} type - 'success', 'error', 'loading', or 'action'
 * @param {string} message - The message to display
 * @param {Object} [options] - Optional config (e.g., actionButtonText, onActionClick, duration)
 */
export const MessageToast = (type, message, options = {}) => {
  const duration = options.duration || 5000;

  switch (type) {
    case 'success':
      return toast.success(message, { duration });
      
    case 'error':
      return toast.error(message, { duration });
      
    case 'loading':
      // Loading toasts often stay until manually dismissed, but we can give them a duration too if desired
      return toast.loading(message, { duration });
      
    case 'action':
      // Toast with an interactive action button
      return toast((t) => (
        <span style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {message}
          <button 
            onClick={() => {
              toast.dismiss(t.id);
              if (options.onActionClick) options.onActionClick();
            }}
            style={{
              background: options.buttonBg || '#007bff',
              color: '#fff',
              border: 'none',
              padding: '4px 10px',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '12px',
              fontWeight: '500'
            }}
          >
            {options.buttonText || 'Action'}
          </button>
        </span>
      ), { duration });

    default:
      return toast(message, { duration });
  }
};