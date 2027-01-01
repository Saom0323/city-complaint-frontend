import { createContext, useCallback, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

import api, { getErrorMessage, setSessionExpiredHandler, tokens } from "../api/client";

const AuthContext = createContext(null);

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(tokens.access));
  const [error, setError] = useState(null);

  const loadUser = useCallback(async () => {
    setError(null);
    setLoading(true);
    try {
      const { data } = await api.get("/auth/me");
      setUser(data);
    } catch (requestError) {
      // After a 401 the tokens are already cleared. Anything else can be retried.
      if (tokens.access) setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setSessionExpiredHandler(() => {
      setUser(null);
      toast.error("Your session has expired. Log in again.", { id: "session" });
    });
    if (tokens.access) loadUser(); // restore the session after a page reload
  }, [loadUser]);

  async function login(username, password) {
    const form = new URLSearchParams({ username, password });
    const { data } = await api.post("/auth/login", form);
    tokens.save(data);
    try {
      const me = await api.get("/auth/me");
      setUser(me.data);
      return me.data;
    } catch (requestError) {
      tokens.clear();
      throw requestError;
    }
  }

  function logout() {
    tokens.clear();
    setUser(null);
    setError(null);
  }

  const value = {
    user,
    isAdmin: user?.role === "admin",
    loading,
    error,
    retry: loadUser,
    login,
    logout,
  };
  return <AuthContext value={value}>{children}</AuthContext>;
}
