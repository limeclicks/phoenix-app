import axios from "axios"

const baseAxios = axios.create({
  baseURL: process.env.baseUrl,
  headers: {
    common: {
      "Access-Control-Allow-Origin": "*",
      'Content-Type': 'application/json'
    }
  }
})

export default baseAxios