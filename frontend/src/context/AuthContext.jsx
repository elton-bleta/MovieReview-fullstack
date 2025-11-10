import { useState, useEffect, createContext } from "react";
import { authAPI } from "../services/api";

//create context
export const AuthContext = createContext();

//provider comp.
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check if user is logged in on app load
  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const token = localStorage.getItem("token");

    if (token) {
      try {
        const response = await authAPI.getMe();
        setUser(response.data);
      } catch (error) {
        console.error("Auth check failed:", error);
        localStorage.removeItem("token");
      }
    }

    setLoading(false);
  };

  // Register function
  const register = async (userData) => {
    try {
      setError(null);
      const response = await authAPI.register(userData);

      // Save token and user data
      localStorage.setItem("token", response.data.token);
      setUser(response.data);

      return { success: true };
    } catch (error) {
      const message = error.response?.data?.error || "Registration failed";
      setError(message);
      return { success: false, error: message };
    }
  };

  // Login function
  const login = async (credentials) => {
    try {
      setError(null);
      const response = await authAPI.login(credentials);

      // Save token and user data
      localStorage.setItem("token", response.data.token);
      setUser(response.data);

      return { success: true };
    } catch (error) {
      const message = error.response?.data?.error || "Login failed";
      setError(message);
      return { success: false, error: message };
    }
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  // Context value
  const value = {
    user,
    loading,
    error,
    register,
    login,
    logout,
    isAuthenticated: !!user, // true if user exists
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
