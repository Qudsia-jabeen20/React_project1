import axios from 'axios'


const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/auth'


export const signup = (data) => axios.post(`${API}/signup`, data)
export const login = (data) => axios.post(`${API}/login`, data)
export const forgotPassword = (data) => axios.post(`${API}/forgot-password`, data)
export const resetPassword = (data) => axios.post(`${API}/reset-password`, data)
