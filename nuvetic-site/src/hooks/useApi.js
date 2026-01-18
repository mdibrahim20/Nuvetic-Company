import { useState, useEffect } from 'react';
import { contentAPI, settingsAPI, leadsAPI, usersAPI } from '../services/api';

/**
 * Custom hook for fetching content pages from API
 * @param {string} pageKey - The content page key (homepage, about, services, etc.)
 * @returns {Object} - { data, loading, error, refetch }
 */
export function useContent(pageKey) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchContent = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Map pageKey to appropriate API method
      const apiMethod = contentAPI[`get${pageKey.charAt(0).toUpperCase() + pageKey.slice(1)}`];
      
      if (!apiMethod) {
        throw new Error(`No API method found for ${pageKey}`);
      }
      
      const response = await apiMethod();
      setData(response.content); // Extract content from response
    } catch (err) {
      setError(err.message);
      console.error(`Error fetching content for ${pageKey}:`, err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (pageKey) {
      fetchContent();
    }
  }, [pageKey]);

  return { data, loading, error, refetch: fetchContent };
}

/**
 * Custom hook for fetching all content pages
 */
export function useAllContent() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchContent = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await contentAPI.getAllContent();
      setData(response);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching all content:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContent();
  }, []);

  return { data, loading, error, refetch: fetchContent };
}

/**
 * Custom hook for fetching settings
 * @param {string} settingKey - The setting key (general, navbar, footer, etc.)
 */
export function useSetting(settingKey) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSetting = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await settingsAPI.get(settingKey);
      setData(response.value); // Extract value from response
    } catch (err) {
      setError(err.message);
      console.error(`Error fetching setting ${settingKey}:`, err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (settingKey) {
      fetchSetting();
    }
  }, [settingKey]);

  return { data, loading, error, refetch: fetchSetting };
}

/**
 * Custom hook for fetching all settings
 */
export function useAllSettings() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await settingsAPI.getAll();
      setData(response);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching all settings:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  return { data, loading, error, refetch: fetchSettings };
}

/**
 * Custom hook for submitting contact form
 */
export function useSubmitLead() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const submitLead = async (leadData) => {
    try {
      setLoading(true);
      setError(null);
      setSuccess(false);
      await leadsAPI.create(leadData);
      setSuccess(true);
      return { success: true };
    } catch (err) {
      setError(err.message);
      console.error('Error submitting lead:', err);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setError(null);
    setSuccess(false);
  };

  return { submitLead, loading, error, success, reset };
}

/**
 * Custom hook for fetching leads (admin)
 */
export function useLeads(filters = {}) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchLeads = async (customFilters) => {
    try {
      setLoading(true);
      setError(null);
      console.log('[useLeads] Fetching leads with filters:', customFilters || filters);
      const response = await leadsAPI.getAll(customFilters || filters);
      console.log('[useLeads] Response received:', response);
      console.log('[useLeads] Response type:', typeof response);
      console.log('[useLeads] Is array?:', Array.isArray(response));
      console.log('[useLeads] Response.data:', response?.data);
      console.log('[useLeads] Response keys:', Object.keys(response || {}));
      
      // Handle response structure - API returns array directly
      let leadsData = [];
      if (Array.isArray(response)) {
        leadsData = response;
      } else if (response && Array.isArray(response.data)) {
        leadsData = response.data;
      } else if (response && typeof response === 'object') {
        // Try to find an array in the response object
        const values = Object.values(response);
        const arrayValue = values.find(v => Array.isArray(v));
        leadsData = arrayValue || [];
      }
      
      console.log('[useLeads] Parsed leads data:', leadsData);
      console.log('[useLeads] Leads count:', leadsData.length);
      setData(leadsData);
    } catch (err) {
      console.error('[useLeads] Error fetching leads:', err);
      setError(err.message);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, [JSON.stringify(filters)]);

  return { data, loading, error, refetch: fetchLeads };
}

/**
 * Hook for managing users
 */
export function useUsers() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await usersAPI.getAll();
      
      // Handle response structure
      let usersData = [];
      if (Array.isArray(response)) {
        usersData = response;
      } else if (response && Array.isArray(response.data)) {
        usersData = response.data;
      } else if (response && Array.isArray(response.users)) {
        usersData = response.users;
      }
      
      setData(usersData);
    } catch (err) {
      console.error('[useUsers] Error fetching users:', err);
      setError(err.message);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return { data, loading, error, refetch: fetchUsers };
}
