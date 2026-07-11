import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import {
  clearAuth,
  getStoredAuth,
  loginUser,
  registerUser,
} from "../services/authService.js";

export const AuthContext = createContext(null);

function readAuthError(error, fallbackMessage) {
  const validationErrors = error.response?.data?.validationErrors;
  if (validationErrors) {
    return Object.values(validationErrors).join(" ");
  }

  return error.response?.data?.message ?? fallbackMessage;
}

export function AuthProvider({ children }) {
  const storedAuth = getStoredAuth();
  const [currentUser, setCurrentUser] = useState(storedAuth.user);
  const [token, setToken] = useState(storedAuth.token);
  const [isLoading, setIsLoading] = useState(false);
  const [authError, setAuthError] = useState("");

  const login = useCallback(async (credentials) => {
    setIsLoading(true);
    setAuthError("");

    try {
      const auth = await loginUser(credentials);
      setCurrentUser(auth.user);
      setToken(auth.token);
      return auth;
    } catch (error) {
      const message = readAuthError(
        error,
        "Unable to sign in. Please check your credentials and try again.",
      );
      setAuthError(message);
      throw new Error(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const register = useCallback(async (payload) => {
    setIsLoading(true);
    setAuthError("");

    try {
      return await registerUser(payload);
    } catch (error) {
      const message = readAuthError(
        error,
        "Unable to create your account. Please try again.",
      );
      setAuthError(message);
      throw new Error(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    clearAuth();
    setCurrentUser(null);
    setToken(null);
    setAuthError("");
  }, []);

  const clearError = useCallback(() => {
    setAuthError("");
  }, []);

  const value = useMemo(
    () => ({
      currentUser,
      token,
      isAuthenticated: Boolean(token && currentUser),
      isLoading,
      authError,
      login,
      register,
      logout,
      clearError,
    }),
    [authError, clearError, currentUser, isLoading, login, logout, register, token],
  );

  useEffect(() => {
    window.addEventListener("auth:unauthorized", logout);

    return () => {
      window.removeEventListener("auth:unauthorized", logout);
    };
  }, [logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
