// src/services/api.js
import axios from 'axios';

// ════════════════════════════════════════════════════════
//  AXIOS INSTANCE
//  withCredentials: true  ← CRITICAL for cookies to be
//  sent cross-origin (http://localhost:5173 → :5000)
// ════════════════════════════════════════════════════════
const API = axios.create({
  baseURL:         'http://localhost:5000/api',
  withCredentials: true,   // ← sends & receives cookies on every request
});

// ── Auto-attach JWT token to every request ───────────────
API.interceptors.request.use((config) => {
  const stored = localStorage.getItem('factpulse_user');
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (parsed.token) config.headers.Authorization = `Bearer ${parsed.token}`;
    } catch (_) {}
  }
  return config;
});

// ── Auto-handle 401 (token expired / invalid) ────────────
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('factpulse_user');
      // Only redirect if not already on auth pages
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// ════════════════════════════════════════════════════════
//  AUTH
// ════════════════════════════════════════════════════════
export const authAPI = {
  register:        (data)        => API.post('/auth/register', data),
  login:           (data)        => API.post('/auth/login', data),          // sends rememberMe in body
  logout:          ()            => API.post('/auth/logout'),               // destroys session + clears cookie
  checkSession:    ()            => API.get('/auth/session'),               // check if session still alive
  forgotPassword:  (data)        => API.post('/auth/forgot-password', data),
  resetPassword:   (token, data) => API.put(`/auth/reset-password/${token}`, data),
  getMe:           ()            => API.get('/auth/me'),
  update:          (data)        => API.put('/auth/update', data),
  changePassword:  (data)        => API.put('/auth/change-password', data),
  saveArticle:     (newsId)      => API.put(`/auth/save/${newsId}`),
  getHistory:      ()            => API.get('/auth/history'),
  clearHistory:    ()            => API.delete('/auth/history'),
};

// ════════════════════════════════════════════════════════
//  NEWS
// ════════════════════════════════════════════════════════
export const newsAPI = {
  getAll:      (params)   => API.get('/news', { params }),
  getFeatured: ()         => API.get('/news/featured'),
  getById:     (id)       => API.get(`/news/${id}`),
  recordView:  (id)       => API.post(`/news/${id}/view`),   // reading history + view count
  create:      (data)     => API.post('/news', data),
  update:      (id, data) => API.put(`/news/${id}`, data),
  delete:      (id)       => API.delete(`/news/${id}`),
  like:        (id)       => API.put(`/news/${id}/like`),
};

// ════════════════════════════════════════════════════════
//  COMMENTS
// ════════════════════════════════════════════════════════
export const commentAPI = {
  getByNews: (newsId)        => API.get(`/comments/${newsId}`),
  add:       (newsId, data)  => API.post(`/comments/${newsId}`, data),
  delete:    (id)            => API.delete(`/comments/${id}`),
};

// ════════════════════════════════════════════════════════
//  CATEGORIES
// ════════════════════════════════════════════════════════
export const categoryAPI = {
  getAll: ()     => API.get('/categories'),
  create: (data) => API.post('/categories', data),
  delete: (id)   => API.delete(`/categories/${id}`),
};

// ════════════════════════════════════════════════════════
//  ADMIN
// ════════════════════════════════════════════════════════
export const adminAPI = {
  getStats:       ()          => API.get('/admin/stats'),
  getUsers:       ()          => API.get('/admin/users'),
  updateRole:     (id, role)  => API.put(`/admin/users/${id}/role`, { role }),
  deleteUser:     (id)        => API.delete(`/admin/users/${id}`),
  toggleFeatured: (id)        => API.put(`/admin/news/${id}/feature`),
};

// ════════════════════════════════════════════════════════
//  UPLOAD
// ════════════════════════════════════════════════════════
export const uploadAPI = {
  image: (file) => {
    const formData = new FormData();
    formData.append('image', file);
    return API.post('/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

// ════════════════════════════════════════════════════════
//  STATIC FALLBACK DATA
// ════════════════════════════════════════════════════════
export const categories = [
  'Politics', 'Business', 'Sports', 'Technology',
  'Entertainment', 'Health', 'Fact Check',
];

export const newsData = [
  {
    id: '1',
    title: 'Historic Win: India Clinches T20 World Cup in Thrilling Finale',
    description: 'In a nail-biting finish at the MCG, Team India defeats arch-rivals by 4 wickets to bring the trophy home after 15 years.',
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1000&q=80',
    date: 'Oct 25, 2023',
    author: 'Rahul Sharma',
    readTime: '5 min read',
    credibilityScore: 99,
    isFeatured: true,
    isLive: true,
    views: '12.4k',
    tags: ['Cricket', 'India', 'World Cup'],
  },
  {
    id: '2',
    title: 'Union Budget 2024: Focus on Infrastructure and Green Energy',
    description: 'Finance Minister announces a historic ₹10 lakh crore allocation for infrastructure, aiming to boost economic growth.',
    category: 'Politics',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
    date: 'Oct 24, 2023',
    author: 'Priya Verma',
    readTime: '8 min read',
    credibilityScore: 96,
    isFeatured: false,
    isLive: false,
    views: '8.1k',
    tags: ['Budget', 'Government', 'Economy'],
  },
  {
    id: '3',
    title: 'Chandrayaan-4: ISRO Confirms Next Lunar Mission by 2025',
    description: 'After the success of Chandrayaan-3, ISRO Chairman reveals ambitious plans for a sample return mission.',
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1000&q=80',
    date: 'Oct 23, 2023',
    author: 'Science Desk',
    readTime: '4 min read',
    credibilityScore: 98,
    isFeatured: false,
    isLive: false,
    views: '6.7k',
    tags: ['ISRO', 'Space', 'Science'],
  },
  {
    id: '4',
    title: 'Sensex Surges 800 Points: Markets Rally Post Budget',
    description: 'Benchmark indices hit record highs as investors cheer the government\'s growth-oriented budget announcements.',
    category: 'Business',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1000&q=80',
    date: 'Oct 23, 2023',
    author: 'Economic Bureau',
    readTime: '3 min read',
    credibilityScore: 94,
    isFeatured: false,
    isLive: true,
    views: '5.3k',
    tags: ['Markets', 'Finance', 'Stocks'],
  },
  {
    id: '5',
    title: 'Bollywood\'s Latest Blockbuster Breaks OTT Records',
    description: 'The recently released action thriller garners 50 million views in its opening weekend on the streaming platform.',
    category: 'Entertainment',
    image: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?auto=format&fit=crop&w=1000&q=80',
    date: 'Oct 22, 2023',
    author: 'Film Correspondent',
    readTime: '2 min read',
    credibilityScore: 88,
    isFeatured: false,
    isLive: false,
    views: '9.2k',
    tags: ['Bollywood', 'Movies', 'OTT'],
  },
];