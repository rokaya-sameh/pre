const API_BASE = 'http://127.0.0.1:8000/api';

class ApiService {
  async request(endpoint, options = {}) {
    const url = `${API_BASE}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(url, config);
    
    if (response.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }

    return response.json();
  }

  async login(email, password) {
    const response = await this.request('/token/', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    if (response.access) {
      localStorage.setItem('token', response.access);
    }
    return response;
  }

  async submitContact(formData) {
    return this.request('/contact/', {
      method: 'POST',
      body: JSON.stringify(formData)
    });
  }

  async logMood(moodData) {
    return this.request('/mood/log/', {
      method: 'POST',
      body: JSON.stringify(moodData)
    });
  }

  async getProfile() {
    return this.request('/profile/');
  }
}

export default new ApiService();