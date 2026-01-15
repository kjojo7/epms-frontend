import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Employee APIs
export const employeeAPI = {
  getAll: () => api.get('/employees'),
  getById: (id) => api.get(`/employees/${id}`),
  create: (data) => api.post('/employees', data),
  update: (id, data) => api.put(`/employees/${id}`, data),
};

// Department APIs
export const departmentAPI = {
  getAll: () => api.get('/departments'),
  getByCode: (code) => api.get(`/departments/${code}`),
  create: (data) => api.post('/departments', data),
};

// Salary APIs
export const salaryAPI = {
  getAll: () => api.get('/salaries'),
  getById: (id) => api.get(`/salaries/${id}`),
  create: (data) => api.post('/salaries', data),
  update: (id, data) => api.put(`/salaries/${id}`, data),
  delete: (id) => api.delete(`/salaries/${id}`),
};

// Report APIs
export const reportAPI = {
  getMonthlyReport: (month) => api.get(`/reports/monthly/${month}`),
  getAllReports: () => api.get('/reports'),
};

// Auth APIs
export const authAPI = {
  login: (username, password) => api.post('/auth/login', { username, password }),
  logout: () => api.post('/auth/logout'),
  checkStatus: () => api.get('/auth/status'),
};

export default api;
