import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios.js";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("taskAppUser");
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState(
    () => localStorage.getItem("taskAppToken") || "",
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (token) {
      api.defaults.headers.common.Authorization = `Bearer ${token}`;
      localStorage.setItem("taskAppToken", token);
    } else {
      delete api.defaults.headers.common.Authorization;
      localStorage.removeItem("taskAppToken");
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      localStorage.setItem("taskAppUser", JSON.stringify(user));
    } else {
      localStorage.removeItem("taskAppUser");
    }
  }, [user]);

  useEffect(() => {
    if (!token) return;

    const loadProfile = async () => {
      setLoading(true);
      try {
        const { data } = await api.get("/auth/profile");
        setUser(data);
      } catch (err) {
        logout();
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [token]);

  const register = async (payload) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.post("/auth/register", payload);
      setUser(data.user);
      setToken(data.token);
      return data;
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const login = async (payload) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.post("/auth/login", payload);
      setUser(data.user);
      setToken(data.token);
      return data;
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch {
      // swallow network errors during logout
    }
    setUser(null);
    setToken("");
    setError(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, token, loading, error, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
