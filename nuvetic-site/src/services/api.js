/**
 * API Client for Nuvetic Laravel Backend
 * Centralized service for all API calls
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

/**
 * Generic request helper with auth token support
 */
const apiRequest = async (endpoint, options = {}) => {
  const token = localStorage.getItem('authToken');
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    
    // Handle 401 Unauthorized
    if (response.status === 401) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('authUser');
      window.location.href = '/admin/login';
      throw new Error('Unauthorized');
    }

    // Parse JSON response
    const data = await response.json().catch(() => null);

    if (!response.ok) {
      // Extract user-friendly error message
      console.error('[API Error]', response.status, data);
      const errorMessage = data?.message || data?.error || `HTTP ${response.status}`;
      const error = new Error(errorMessage);
      error.status = response.status;
      error.code = data?.error;
      error.validationErrors = data?.errors; // Laravel validation errors
      throw error;
    }

    return data;
  } catch (error) {
    // Network errors or fetch failures
    if (error.message === 'Failed to fetch' || error.name === 'TypeError') {
      throw new Error('Unable to connect to the server. Please check your internet connection.');
    }
    throw error;
  }
};

// ==================== Authentication API ====================

export const authAPI = {
  async login(email, password) {
    return apiRequest('/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  async logout() {
    return apiRequest('/logout', {
      method: 'POST',
    });
  },

  async verifyToken() {
    return apiRequest('/verify-token');
  },

  async getProfile() {
    return apiRequest('/profile');
  },
};

// ==================== Content API ====================

export const contentAPI = {
  async getHomepage() {
    return apiRequest('/content/homepage');
  },

  async updateHomepage(content) {
    return apiRequest('/admin/content/homepage', {
      method: 'PUT',
      body: JSON.stringify({ content }),
    });
  },

  async getServices() {
    return apiRequest('/content/services');
  },

  async updateServices(content) {
    return apiRequest('/admin/content/services', {
      method: 'PUT',
      body: JSON.stringify({ content }),
    });
  },

  async getWork() {
    return apiRequest('/content/work');
  },

  async updateWork(content) {
    return apiRequest('/admin/content/work', {
      method: 'PUT',
      body: JSON.stringify({ content }),
    });
  },

  async getAbout() {
    return apiRequest('/content/about');
  },

  async updateAbout(content) {
    return apiRequest('/admin/content/about', {
      method: 'PUT',
      body: JSON.stringify({ content }),
    });
  },

  async getProcess() {
    return apiRequest('/content/process');
  },

  async updateProcess(content) {
    return apiRequest('/admin/content/process', {
      method: 'PUT',
      body: JSON.stringify({ content }),
    });
  },

  async getInsights() {
    return apiRequest('/content/insights');
  },

  async updateInsights(content) {
    return apiRequest('/admin/content/insights', {
      method: 'PUT',
      body: JSON.stringify({ content }),
    });
  },

  async getContact() {
    return apiRequest('/content/contact');
  },

  async updateContact(content) {
    return apiRequest('/admin/content/contact', {
      method: 'PUT',
      body: JSON.stringify({ content }),
    });
  },

  async getChatbot() {
    return apiRequest('/content/chatbot');
  },

  async updateChatbot(content) {
    return apiRequest('/admin/content/chatbot', {
      method: 'PUT',
      body: JSON.stringify({ content }),
    });
  },
};

// ==================== Leads API ====================

export const leadsAPI = {
  async getAll() {
    return apiRequest('/admin/leads');
  },

  async create(leadData) {
    return apiRequest('/leads', {
      method: 'POST',
      body: JSON.stringify(leadData),
    });
  },

  async update(id, updates) {
    return apiRequest(`/admin/leads/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },

  async delete(id) {
    return apiRequest(`/admin/leads/${id}`, {
      method: 'DELETE',
    });
  },

  async sendEmail(id, emailData) {
    return apiRequest(`/admin/leads/${id}/send-email`, {
      method: 'POST',
      body: JSON.stringify(emailData),
    });
  },
};

// ==================== Settings API ====================

export const settingsAPI = {
  async getAll() {
    return apiRequest('/settings');
  },

  async get(settingKey) {
    return apiRequest(`/settings/${settingKey}`);
  },

  async update(settingKey, value) {
    return apiRequest(`/admin/settings/${settingKey}`, {
      method: 'PUT',
      body: JSON.stringify({ value }),
    });
  },
};

// ==================== Users API ====================

export const usersAPI = {
  async getAll() {
    return apiRequest('/admin/users');
  },

  async create(userData) {
    return apiRequest('/admin/users', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  async update(id, userData) {
    return apiRequest(`/admin/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  },

  async delete(id) {
    return apiRequest(`/admin/users/${id}`, {
      method: 'DELETE',
    });
  },
};

// ==================== Legacy ApiClient Class ====================

class ApiClient {
  constructor(baseURL) {
    this.baseURL = baseURL;
  }

  /**
   * Generic fetch wrapper with error handling
   */
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const error = await response.json().catch(() => ({ error: 'Request failed' }));
        throw new Error(error.error || error.message || `HTTP ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`API Error [${endpoint}]:`, error);
      throw error;
    }
  }

  // ==================== Content Pages ====================

  /**
   * Get all content pages
   */
  async getAllContent() {
    return this.request('/content');
  }

  /**
   * Get specific content page by key
   * @param {string} pageKey - homepage, about, services, work, process, insights, contact, chatbot
   */
  async getContent(pageKey) {
    return this.request(`/content/${pageKey}`);
  }

  /**
   * Create new content page (admin)
   */
  async createContent(pageKey, content) {
    return this.request('/admin/content', {
      method: 'POST',
      body: JSON.stringify({ page_key: pageKey, content }),
    });
  }

  /**
   * Update content page (admin)
   */
  async updateContent(pageKey, content) {
    return this.request(`/admin/content/${pageKey}`, {
      method: 'PUT',
      body: JSON.stringify({ content }),
    });
  }

  /**
   * Delete content page (admin)
   */
  async deleteContent(pageKey) {
    return this.request(`/admin/content/${pageKey}`, {
      method: 'DELETE',
    });
  }

  // ==================== Site Settings ====================

  /**
   * Get all site settings
   */
  async getAllSettings() {
    return this.request('/settings');
  }

  /**
   * Get specific setting by key
   * @param {string} settingKey - general, navbar, footer, integrations, email
   */
  async getSetting(settingKey) {
    return this.request(`/settings/${settingKey}`);
  }

  /**
   * Create new setting (admin)
   */
  async createSetting(settingKey, value) {
    return this.request('/admin/settings', {
      method: 'POST',
      body: JSON.stringify({ setting_key: settingKey, value }),
    });
  }

  /**
   * Update setting (admin)
   */
  async updateSetting(settingKey, value) {
    return this.request(`/admin/settings/${settingKey}`, {
      method: 'PUT',
      body: JSON.stringify({ value }),
    });
  }

  /**
   * Delete setting (admin)
   */
  async deleteSetting(settingKey) {
    return this.request(`/admin/settings/${settingKey}`, {
      method: 'DELETE',
    });
  }

  // ==================== Leads Management ====================

  /**
   * Submit contact form / Create lead (public)
   */
  async submitLead(leadData) {
    return this.request('/leads', {
      method: 'POST',
      body: JSON.stringify(leadData),
    });
  }

  /**
   * Get all leads with optional filters (admin)
   */
  async getLeads(filters = {}) {
    const params = new URLSearchParams();
    
    if (filters.status && filters.status !== 'all') {
      params.append('status', filters.status);
    }
    if (filters.project_type && filters.project_type !== 'all') {
      params.append('project_type', filters.project_type);
    }
    if (filters.query) {
      params.append('query', filters.query);
    }
    if (filters.sort) {
      params.append('sort', filters.sort);
    }
    if (filters.order) {
      params.append('order', filters.order);
    }

    const queryString = params.toString();
    return this.request(`/admin/leads${queryString ? `?${queryString}` : ''}`);
  }

  /**
   * Get single lead by ID (admin)
   */
  async getLead(id) {
    return this.request(`/admin/leads/${id}`);
  }

  /**
   * Update lead (admin)
   */
  async updateLead(id, updates) {
    return this.request(`/admin/leads/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  /**
   * Delete lead (admin)
   */
  async deleteLead(id) {
    return this.request(`/admin/leads/${id}`, {
      method: 'DELETE',
    });
  }

  /**
   * Bulk update lead status (admin)
   */
  async bulkUpdateLeadStatus(ids, status) {
    return this.request('/admin/leads/bulk-status', {
      method: 'POST',
      body: JSON.stringify({ ids, status }),
    });
  }
}

// Export singleton instance
export const apiClient = new ApiClient(API_BASE_URL);

// Export class for testing or custom instances
export default ApiClient;
