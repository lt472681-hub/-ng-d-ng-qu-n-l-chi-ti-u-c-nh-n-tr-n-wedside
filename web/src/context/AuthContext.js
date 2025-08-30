import React, { createContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const raw = sessionStorage.getItem("auth_user");
    if (raw) setUser(JSON.parse(raw));
  }, []);

  function login(userData) {
    // preserve existing stored profile fields (avatar/name) if present
    try {
      const raw = sessionStorage.getItem("auth_user");
      const prev = raw ? JSON.parse(raw) : {};
      const merged = { ...prev, ...userData };
      setUser(merged);
      sessionStorage.setItem("auth_user", JSON.stringify(merged));
      return;
    } catch (err) {
      setUser(userData);
      sessionStorage.setItem("auth_user", JSON.stringify(userData));
    }
  }

  function logout() {
    setUser(null);
    sessionStorage.removeItem("auth_user");
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;
