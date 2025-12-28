import axios from 'axios'

const API_BASE = '' // set backend base URL if needed, e.g. 'http://localhost:4000'

export async function registerStudent(payload){
  const url = `${API_BASE}/api/auth/register`
  return axios.post(url, payload)
}

export async function loginStudent(payload){
  const url = `${API_BASE}/api/auth/login`
  return axios.post(url, payload)
}

export async function loginAdmin(payload){
  const url = `${API_BASE}/api/auth/admin/login`
  return axios.post(url, payload)
}

export async function loginTeacher(payload){
  const url = `${API_BASE}/api/auth/teacher/login`
  return axios.post(url, payload)
}

export function saveToken(token){
  localStorage.setItem('auth_token', token)
}

export function clearToken(){
  localStorage.removeItem('auth_token')
}

export function getToken(){
  return localStorage.getItem('auth_token')
}

export async function registerTeacher(payload){
  const url = `${API_BASE}/api/auth/register/teacher`
  return axios.post(url, payload)
}
