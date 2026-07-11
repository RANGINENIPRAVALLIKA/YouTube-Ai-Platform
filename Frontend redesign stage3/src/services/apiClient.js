import axios from "axios";
import { appConfig } from "../config/app.config.js";
import { AUTH_STORAGE_KEYS } from "../constants/app.constants.js";

export const apiClient = axios.create({
  baseURL: appConfig.apiBaseUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

function readStoredToken() {
  return (
    localStorage.getItem(AUTH_STORAGE_KEYS.TOKEN) ??
    sessionStorage.getItem(AUTH_STORAGE_KEYS.TOKEN)
  );
}

apiClient.interceptors.request.use((config) => {
  const token = readStoredToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(AUTH_STORAGE_KEYS.TOKEN);
      localStorage.removeItem(AUTH_STORAGE_KEYS.USER);
      localStorage.removeItem(AUTH_STORAGE_KEYS.STORAGE_TYPE);
      sessionStorage.removeItem(AUTH_STORAGE_KEYS.TOKEN);
      sessionStorage.removeItem(AUTH_STORAGE_KEYS.USER);
      window.dispatchEvent(new Event("auth:unauthorized"));
    }

    return Promise.reject(error);
  },
);
