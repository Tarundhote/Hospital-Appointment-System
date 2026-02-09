import axios from 'axios';

const api = axios.create({
  // baseURL: 'http://localhost:5000/api',
   baseURL: 'https://hospital-appointment-system-d7ur.onrender.com',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth API calls
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  getMe: () => api.get('/auth/me'),
  getDoctors: () => api.get('/auth/doctors'),
  getPatients: () => api.get('/auth/patients')
};

// Appointment API calls
export const appointmentAPI = {
  bookAppointment: (appointmentData) => api.post('/appointments', appointmentData),
  getAppointments: () => api.get('/appointments'),
  getAllAppointments: () => api.get('/appointments/all'),
  getAppointment: (id) => api.get(`/appointments/${id}`),
  cancelAppointment: (id) => api.put(`/appointments/${id}/cancel`),
  updateStatus: (id, status) => api.put(`/appointments/${id}/status`, { status })
};

export default api;
