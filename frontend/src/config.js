export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

export const api = (url, options = {}) => {
  return fetch(`${API_BASE_URL}${url}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });
};