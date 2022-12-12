import axios from "axios"

export const localStoreSave = (key: string, value: string) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(key, value)
  }
}

export const localStoreGet = (key: string) => {
  if (typeof window !== 'undefined') {
    localStorage.getItem(key)
  }
}

export const localStoreDelete = (key: string) => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(key)
  }
}

const baseAxios = axios.create({
  baseURL: process.env.baseUrl,
  headers: {
    common: {
      "Access-Control-Allow-Origin": "*",
      'Content-Type': 'application/json',
      "Authorization": `Bearer ${localStoreGet('audioSockettoken')}`
    }
  }
})

export default baseAxios
