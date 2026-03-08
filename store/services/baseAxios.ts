import axios from "axios";
import { isEmpty } from "lodash";

export const localStoreSave = (key: string, value: string) => {
  if (typeof window !== "undefined") {
    return localStorage.setItem(key, value);
  }
};

export const localStoreGet = (key: string) => {
  if (typeof window !== "undefined") {
    return localStorage.getItem(key);
  }
};

export const localStoreDelete = (key: string) => {
  if (typeof window !== "undefined") {
    return localStorage.removeItem(key);
  }
};

let baseAxios = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL,
  headers: {
    common: {
      "Access-Control-Allow-Origin": "*",
      "Content-Type": "application/json",
    },
  },
});

// Request interceptor to add Authorization header
baseAxios.interceptors.request.use(
  (config) => {
    let token = "";
    if (
      window &&
      window.location &&
      window.location.href.includes("fingerPrintForMove")
    ) {
      let url = new URL(window.location.href);
      token = url.searchParams.get("fingerPrintForMove") || "";
      localStoreSave("audioSocketToken", token);
    }
    token = localStorage.getItem("audioSocketToken") || "";
    if (!isEmpty(token)) {
      // @ts-ignore
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default baseAxios;
