const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000); // 12 second timeout

    const response = await fetch(url, {
      ...config,
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      let errorMessage = 'An error occurred while processing your request.';
      if (data?.detail) {
        if (typeof data.detail === 'string') {
          errorMessage = data.detail;
        } else if (Array.isArray(data.detail)) {
          errorMessage = data.detail.map((err) => `${err.loc?.join('.')}: ${err.msg}`).join(', ');
        }
      } else if (data?.message) {
        errorMessage = data.message;
      }
      throw new ApiError(errorMessage, response.status, data);
    }

    return data;
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new ApiError('Transmission timed out. Please check backend connection.', 408);
    }
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(
      error.message || 'Unable to connect to the backend server.',
      0
    );
  }
}

export const api = {
  // Contact endpoint
  sendContactMessage: (payload) =>
    request('/api/v1/contact', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  // Projects endpoint
  getProjects: (category) => {
    const query = category ? `?category=${encodeURIComponent(category)}` : '';
    return request(`/api/v1/projects${query}`);
  },

  // Blog endpoint
  getBlogPosts: (tag) => {
    const query = tag ? `?tag=${encodeURIComponent(tag)}` : '';
    return request(`/api/v1/blog${query}`);
  },

  // Health check
  checkHealth: () => request('/health'),
};
