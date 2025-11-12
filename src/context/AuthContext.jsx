import React, { createContext, useEffect, useState } from "react";
import axios from "../api/axiosInstance.js";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => localStorage.getItem("token"));

  useEffect(() => {
    // try to load token and user from localStorage
    const token = localStorage.getItem("token");
    const userJson = localStorage.getItem("user");
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      if (userJson) setUser(JSON.parse(userJson));
      else {
        // optionally fetch user info from backend if needed
        setUser({}); // placeholder minimal
      }
    }
  }, []);

  const login = (token, userObj) => {
    localStorage.setItem("token", token);
    if (userObj) localStorage.setItem("user", JSON.stringify(userObj));
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    setUser(userObj || {});
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
    window.location = "/login";
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
