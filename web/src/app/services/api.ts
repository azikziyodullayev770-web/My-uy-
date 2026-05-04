const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const getToken = () => localStorage.getItem('token');
export const getRefreshToken = () => localStorage.getItem('refreshToken');

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
}

export interface Listing {
  _id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  images: string[];
  createdBy: User;
}

async function apiCall(endpoint: string, options: RequestInit = {}) {
  const token = getToken();
  
  const headers = new Headers(options.headers || {});
  
  if (!(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }
  
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  let response: Response;
  try {
    response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });
  } catch (err) {
    throw new Error('Network error: Cannot connect to the server.');
  }

  if (response.status === 401 && endpoint !== '/auth/login' && endpoint !== '/auth/refresh') {
    const refreshToken = getRefreshToken();
    if (refreshToken) {
      try {
        const refreshRes = await fetch(`${API_URL}/auth/refresh`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refreshToken })
        });
        
        if (refreshRes.ok) {
          const refreshData = await refreshRes.json();
          localStorage.setItem('token', refreshData.token);
          localStorage.setItem('refreshToken', refreshData.refreshToken);
          
          headers.set('Authorization', `Bearer ${refreshData.token}`);
          response = await fetch(`${API_URL}${endpoint}`, {
            ...options,
            headers,
          });
        }
      } catch (err) {
        localStorage.clear();
        window.location.href = '/login';
        throw new Error('Session expired.');
      }
    }
  }

  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'API Error');
  return data;
}

export const authService = {
  login: async (credentials: any) => {
    const data = await apiCall('/auth/login', { method: 'POST', body: JSON.stringify(credentials) });
    if (data.token) localStorage.setItem('token', data.token);
    if (data.refreshToken) localStorage.setItem('refreshToken', data.refreshToken);
    if (data.user) localStorage.setItem('user', JSON.stringify(data.user));
    return data;
  },
    
  register: async (userData: any) => {
    const data = await apiCall('/auth/register', { method: 'POST', body: JSON.stringify(userData) });
    if (data.token) localStorage.setItem('token', data.token);
    if (data.refreshToken) localStorage.setItem('refreshToken', data.refreshToken);
    if (data.user) localStorage.setItem('user', JSON.stringify(data.user));
    return data;
  },
  
  logout: async () => {
    try {
      await apiCall('/auth/logout', { method: 'POST' });
    } finally {
      localStorage.clear();
      window.location.href = '/login';
    }
  }
};

export const listingService = {
  getAll: () => apiCall('/listings'),
  getOne: (id: string) => apiCall(`/listings/${id}`),
  create: (formData: FormData) => apiCall('/listings', { method: 'POST', body: formData }),
  update: (id: string, formData: FormData) => apiCall(`/listings/${id}`, { method: 'PUT', body: formData }),
  delete: (id: string) => apiCall(`/listings/${id}`, { method: 'DELETE' }),
};
