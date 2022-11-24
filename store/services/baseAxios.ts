import axios from "axios"

const instance = axios.create({
  baseURL: process.env.BASE_URL,
  headers: {
    common: {
      'Content-Type': 'application/json'
    }
  }
});

export default instance