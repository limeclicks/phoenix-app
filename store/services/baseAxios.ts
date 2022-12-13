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

export default baseAxios
