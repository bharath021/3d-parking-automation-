// src/auth/useAuth.js
import { createContext, useContext, useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const navigate = useNavigate();

  // --- State (initialized from sessionStorage) ---
  const [token, setToken] = useState(() => sessionStorage.getItem("token") || null);
  const [user, setUser] = useState(() => {
    const storedUser = sessionStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  // --- Persist token in sessionStorage ---
  useEffect(() => {
    if (token) {
      sessionStorage.setItem("token", token);
    } else {
      sessionStorage.removeItem("token");
    }
  }, [token]);

  // --- Persist user in sessionStorage ---
  useEffect(() => {
    if (user) {
      sessionStorage.setItem("user", JSON.stringify(user));
    } else {
      sessionStorage.removeItem("user");
    }
  }, [user]);

  // --- Auth API ---
  const login = async ({ email, password }) => {
    if (!email || !password) {
      throw new Error("Email and password are required");
    }

    // 🔹 Replace this with a real API request
    const fakeUser = { name: "Demo User", email };
    const fakeToken = "demo-token-123";

    setUser(fakeUser);
    setToken(fakeToken);

    // Redirect after login
    navigate("/cars", { replace: true });
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    sessionStorage.clear();
    navigate("/login", { replace: true });
  };

  // --- Memoized value for context consumers ---
  const value = useMemo(
    () => ({ user, token, login, logout }),
    [user, token]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// --- Hook to consume AuthContext ---
export function useAuth() {
  return useContext(AuthContext);
}