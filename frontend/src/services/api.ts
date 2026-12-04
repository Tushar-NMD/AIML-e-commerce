// API Base URL
const API_BASE_URL = 'http://localhost:5000/api';

// Helper function to get auth headers
const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };
  
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  
  return headers;
};

// Helper function to handle API responses
const handleResponse = async (response: Response) => {
  const data = await response.json().catch(() => ({}));
  
  if (!response.ok) {
    // Handle 401 Unauthorized
    if (response.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    
    // Throw error message from server or default message
    throw data.message || `Request failed with status ${response.status}`;
  }
  
  return data;
};

// API object with common methods
const api = {
  get: async (url: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}${url}`, {
        method: 'GET',
        headers: getAuthHeaders(),
        credentials: 'include',
      });
      return handleResponse(response);
    } catch (error) {
      if (error instanceof TypeError) {
        throw 'Network error. Please check your connection.';
      }
      throw error;
    }
  },

  post: async (url: string, body?: any) => {
    try {
      const response = await fetch(`${API_BASE_URL}${url}`, {
        method: 'POST',
        headers: getAuthHeaders(),
        credentials: 'include',
        body: body ? JSON.stringify(body) : undefined,
      });
      return handleResponse(response);
    } catch (error) {
      if (error instanceof TypeError) {
        throw 'Network error. Please check your connection.';
      }
      throw error;
    }
  },

  put: async (url: string, body?: any) => {
    try {
      const response = await fetch(`${API_BASE_URL}${url}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        credentials: 'include',
        body: body ? JSON.stringify(body) : undefined,
      });
      return handleResponse(response);
    } catch (error) {
      if (error instanceof TypeError) {
        throw 'Network error. Please check your connection.';
      }
      throw error;
    }
  },

  delete: async (url: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}${url}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
        credentials: 'include',
      });
      return handleResponse(response);
    } catch (error) {
      if (error instanceof TypeError) {
        throw 'Network error. Please check your connection.';
      }
      throw error;
    }
  },
};

export default api;
