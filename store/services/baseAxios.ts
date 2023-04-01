import axios from "axios"

export const localStoreSave = (key: string, value: string) => {
  if (typeof window !== 'undefined') {
    return localStorage.setItem(key, value)
  }
}

export const localStoreGet = (key: string) => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem(key)
  }
}

export const localStoreDelete = (key: string) => {
  if (typeof window !== 'undefined') {
    return localStorage.removeItem(key)
  }
}

let baseAxios = axios.create({
  baseURL: process.env.baseUrl,
  headers: {
    common: {
      "Access-Control-Allow-Origin": "*",
      'Content-Type': 'application/json'
    }
  }
})

// Request interceptor to add Authorization header
baseAxios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('audioSocketToken');
    if (token) {
      // @ts-ignore
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default baseAxios
