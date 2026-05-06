// src/utils/errorHandler.js

export const handleApiError = (error) => {
  console.error('API Error:', error);

  if (error.response) {
    // The request was made and the server responded with a status code
    // that falls out of the range of 2xx
    const { status, data } = error.response;

    switch (status) {
      case 400:
        return {
          message: data?.error || data?.message || 'Invalid request. Please check your input.',
          type: 'validation'
        };
      case 401:
        return {
          message: 'Your session has expired. Please login again.',
          type: 'auth',
          action: 'redirect_to_login'
        };
      case 403:
        return {
          message: 'You do not have permission to perform this action.',
          type: 'permission'
        };
      case 404:
        return {
          message: 'The requested resource was not found.',
          type: 'not_found'
        };
      case 429:
        return {
          message: 'Too many requests. Please try again later.',
          type: 'rate_limit'
        };
      case 500:
        return {
          message: 'Server error. Please try again later.',
          type: 'server'
        };
      default:
        return {
          message: data?.error || data?.message || 'An unexpected error occurred.',
          type: 'unknown'
        };
    }
  } else if (error.request) {
    // The request was made but no response was received
    return {
      message: 'Network error. Please check your connection.',
      type: 'network'
    };
  } else {
    // Something happened in setting up the request that triggered an Error
    return {
      message: error.message || 'An unexpected error occurred.',
      type: 'client'
    };
  }
};

export const showErrorNotification = (error, customMessage = null) => {
  const errorInfo = handleApiError(error);
  const message = customMessage || errorInfo.message;

  // You can integrate with a notification system here
  // For now, we'll use alert as a fallback
  alert(message);

  return errorInfo;
};

export const getErrorMessage = (error) => {
  const errorInfo = handleApiError(error);
  return errorInfo.message;
};

export const isAuthError = (error) => {
  const errorInfo = handleApiError(error);
  return errorInfo.type === 'auth';
};

export const isNetworkError = (error) => {
  const errorInfo = handleApiError(error);
  return errorInfo.type === 'network';
};

export const isServerError = (error) => {
  const errorInfo = handleApiError(error);
  return errorInfo.type === 'server';
};

// Retry logic for failed requests
export const retryRequest = async (requestFn, maxRetries = 3, delay = 1000) => {
  let lastError;

  for (let i = 0; i < maxRetries; i++) {
    try {
      return await requestFn();
    } catch (error) {
      lastError = error;

      // Don't retry on auth errors or client errors
      if (isAuthError(error) || error.response?.status < 500) {
        throw error;
      }

      // Wait before retrying
      if (i < maxRetries - 1) {
        await new Promise(resolve => setTimeout(resolve, delay * (i + 1)));
      }
    }
  }

  throw lastError;
};

// Debounce utility for search inputs
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Throttle utility for scroll events
export const throttle = (func, limit) => {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};