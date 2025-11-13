import { createContext, useContext, useMemo, useState, useEffect } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => sessionStorage.getItem("site") || null);
  const [user, setUser]   = useState(() => {
    const s = sessionStorage.getItem("user");
    return s ? JSON.parse(s) : null;
  });

  useEffect(() => {
    if (token) sessionStorage.setItem("site", token);
    else sessionStorage.removeItem("site");
  }, [token]);

  useEffect(() => {
    if (user) sessionStorage.setItem("user", JSON.stringify(user));
    else sessionStorage.removeItem("user");
  }, [user]);

  // return a Promise so the caller can await and then navigate
  const login = ({ email, password }) =>
    new Promise((resolve, reject) => {
      if (!email || !password) return reject(new Error("Invalid credentials"));
      setUser({ name: "User", email });
      setToken("mockToken123");
      resolve(true);
    });

  const logout = () => {
    setUser(null);
    setToken(null);
    sessionStorage.clear();
  };

  const value = useMemo(() => ({ token, user, login, logout }), [token, user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}