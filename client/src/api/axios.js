import axios from 'axios';

// استخدام متغير البيئة VITE_API_URL في الاستضافة السحابية أو localhost في التطوير المحلي
const apiBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: apiBaseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
});

// اعتراض الطلبات لإضافة رمز المصادقة JWT إن وجد
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('aljubairi_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// اعتراض الردود للتعامل مع انتهاء الجلسة 401
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('aljubairi_token');
      localStorage.removeItem('aljubairi_admin');
      if (window.location.pathname.startsWith('/admin')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
