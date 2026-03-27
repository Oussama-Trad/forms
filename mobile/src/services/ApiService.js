/**
 * ApiService.js – Central HTTP client for the QHSE backend.
 *
 * All screens and presenters should import this service
 * instead of calling fetch/axios directly.
 *
 * Base URL is read from the .env file via EXPO_PUBLIC_API_URL.
 * Fallback: http://10.0.2.2:8080 (Android emulator → localhost)
 */
import axios from 'axios';

const BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://10.0.2.2:8080';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// ── Request interceptor ──────────────────────────────────────────────────────
// Attach auth token when available (JWT, to be added in production)
apiClient.interceptors.request.use((config) => {
  // const token = await AsyncStorage.getItem('auth_token');
  // if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ── Response interceptor ─────────────────────────────────────────────────────
// Normalize error messages from the backend
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.response?.data ||
      error.message ||
      'Unexpected error';
    return Promise.reject(new Error(message));
  }
);

// ─────────────────────────────────────────────────────────────────────────────
// USER ENDPOINTS
// ─────────────────────────────────────────────────────────────────────────────

export const UserService = {
  /** GET /api/users */
  getAllUsers: () => apiClient.get('/api/users').then(r => r.data),

  /** GET /api/users/email?email=xxx */
  getUserByEmail: (email) =>
    apiClient.get('/api/users/email', { params: { email } }).then(r => r.data),

  /** POST /api/users */
  createUser: (payload) => apiClient.post('/api/users', payload).then(r => r.data),
};

// ─────────────────────────────────────────────────────────────────────────────
// FORM ENDPOINTS
// ─────────────────────────────────────────────────────────────────────────────

export const FormService = {
  /** GET /api/forms  (optional params: userId, type, status) */
  getAllForms: (params = {}) => apiClient.get('/api/forms', { params }).then(r => r.data),

  /** GET /api/forms/:id */
  getFormById: (id) => apiClient.get(`/api/forms/${id}`).then(r => r.data),

  /** POST /api/forms */
  createForm: (payload) => apiClient.post('/api/forms', payload).then(r => r.data),

  /** PUT /api/forms/:id */
  updateForm: (id, payload) => apiClient.put(`/api/forms/${id}`, payload).then(r => r.data),

  /** DELETE /api/forms/:id */
  deleteForm: (id) => apiClient.delete(`/api/forms/${id}`).then(r => r.data),
};

// ─────────────────────────────────────────────────────────────────────────────
// AUDIO ENDPOINTS
// ─────────────────────────────────────────────────────────────────────────────

export const AudioService = {
  /**
   * POST /api/audio/upload  (multipart/form-data)
   * @param {string} fileUri  – local URI from expo-av
   * @param {string} userId
   */
  uploadAudio: async (fileUri, userId) => {
    const formData = new FormData();
    formData.append('file', {
      uri: fileUri,
      name: 'recording.m4a',
      type: 'audio/m4a',
    });
    formData.append('userId', userId);

    const response = await apiClient.post('/api/audio/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  /** GET /api/audio?userId=xxx */
  getAudiosByUserId: (userId) =>
    apiClient.get('/api/audio', { params: { userId } }).then(r => r.data),
};

export default apiClient;
