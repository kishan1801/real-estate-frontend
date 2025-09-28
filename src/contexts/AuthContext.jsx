// src/contexts/AuthContext.jsx
import React, {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { getCurrentUser } from "../services/auth";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // initialize once from storage/helper
  const [user, setUser] = useState(() => {
    try {
      return getCurrentUser() || null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    setUser(getCurrentUser() || null);
  }, []);

  const refreshUser = useCallback(() => {
    setUser(getCurrentUser() || null);
  }, []);

  useEffect(() => {
    function onStorage(e) {
      if (e.key === "token" || e.key === "user") {
        setUser(getCurrentUser() || null);
      }
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const value = useMemo(() => ({ user, refreshUser }), [user, refreshUser]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
