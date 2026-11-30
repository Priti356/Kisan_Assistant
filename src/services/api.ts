import axios from 'axios';

// Base API configuration
const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';

export const apiClient = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000, // 15 seconds timeout
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor with user-friendly error formatting
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    let friendlyMessage = 'Unable to connect to Kisan Voice AI servers. Please ensure backend is running.';
    
    if (error.response) {
      // Server returned error status code
      if (error.response.data && error.response.data.detail) {
        friendlyMessage = error.response.data.detail;
      } else if (error.response.status === 404) {
        friendlyMessage = 'Requested resource was not found.';
      } else if (error.response.status >= 500) {
        friendlyMessage = 'Server error occurred while processing your farming query. Please try again.';
      }
    } else if (error.code === 'ECONNABORTED') {
      friendlyMessage = 'Request timed out. Please check your internet connection and retry.';
    }

    return Promise.reject(new Error(friendlyMessage));
  }
);

export default apiClient;
