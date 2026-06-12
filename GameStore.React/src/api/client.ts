import axios from 'axios';

const apiClient = axios.create({
  baseURL: '/api',          // proxied by Vite → http://localhost:5004
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor: surface meaningful error messages
apiClient.interceptors.response.use(
  (response: import('axios').AxiosResponse) => response,
  (error: import('axios').AxiosError<{ title?: string }>) => {
    const data = error.response?.data;
    const message =
      (typeof data === 'object' && data !== null && 'title' in data ? data.title : null) ||
      (typeof data === 'string' ? data : null) ||
      error.message ||
      'An unexpected error occurred';
    return Promise.reject(new Error(message));
  }
);

export default apiClient;
