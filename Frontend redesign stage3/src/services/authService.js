import { apiClient } from "./apiClient.js";
import { AUTH_STORAGE_KEYS } from "../constants/app.constants.js";

const AUTH_ENDPOINTS = {
  LOGIN: "/api/auth/login",
  REGISTER: "/api/auth/register",
};

function selectStorage(rememberMe) {
  return rememberMe ? localStorage : sessionStorage;
}

function normalizeUserFromLogin(response) {
  return {
    id: response.userId,
    fullName: response.fullName,
    email: response.email,
    role: response.role,
  };
}

function persistAuth({ token, user, rememberMe }) {
  clearAuth();
  const storage = selectStorage(rememberMe);

  storage.setItem(AUTH_STORAGE_KEYS.TOKEN, token);
  storage.setItem(AUTH_STORAGE_KEYS.USER, JSON.stringify(user));
  localStorage.setItem(
    AUTH_STORAGE_KEYS.STORAGE_TYPE,
    rememberMe ? "local" : "session",
  );
}

export function getStoredAuth() {
  const token =
    localStorage.getItem(AUTH_STORAGE_KEYS.TOKEN) ??
    sessionStorage.getItem(AUTH_STORAGE_KEYS.TOKEN);
  const userValue =
    localStorage.getItem(AUTH_STORAGE_KEYS.USER) ??
    sessionStorage.getItem(AUTH_STORAGE_KEYS.USER);

  if (!token || !userValue) {
    return { token: null, user: null };
  }

  try {
    return { token, user: JSON.parse(userValue) };
  } catch {
    clearAuth();
    return { token: null, user: null };
  }
}

export function clearAuth() {
  localStorage.removeItem(AUTH_STORAGE_KEYS.TOKEN);
  localStorage.removeItem(AUTH_STORAGE_KEYS.USER);
  localStorage.removeItem(AUTH_STORAGE_KEYS.STORAGE_TYPE);
  sessionStorage.removeItem(AUTH_STORAGE_KEYS.TOKEN);
  sessionStorage.removeItem(AUTH_STORAGE_KEYS.USER);
}

export async function loginUser({ email, password, rememberMe }) {
  const response = await apiClient.post(AUTH_ENDPOINTS.LOGIN, {
    email: email.trim(),
    password,
  });

  const token = response.data.accessToken;
  const user = normalizeUserFromLogin(response.data);

  persistAuth({ token, user, rememberMe });

  return { token, user };
}

export async function registerUser({ fullName, email, password }) {
  const response = await apiClient.post(AUTH_ENDPOINTS.REGISTER, {
    fullName: fullName.trim(),
    email: email.trim(),
    password,
  });

  return response.data;
}
