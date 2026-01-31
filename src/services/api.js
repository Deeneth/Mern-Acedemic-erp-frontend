import axios from 'axios';

const api = axios.create({
  baseURL: 'https://mern-acedemic-erp-backend.onrender.com/api'
});

export default api;