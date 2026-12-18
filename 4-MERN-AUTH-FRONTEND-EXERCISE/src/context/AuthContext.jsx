import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { authApi, getUserFromResponse } from "../api/authApi";
import { setUnauthorizedHandler } from "../api/axiosClient";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading");
  const [sessionMessage, setSessionMessage] = useState("");
  const navigate = useNavigate();

  const restoreSession = useCallback(async () => {
    try {
      const response = await authApi.me(true);
      setUser(getUserFromResponse(response));
      setStatus("authenticated");
    } catch (error) {
      if (error.response?.status === 401) {
        setUser(null);
        setStatus("guest");
      } else {
        setUser(null);
        setStatus("guest");
      }
    }
  }, []);

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  const handleUnauthorized = useCallback(() => {
    setUser(null);
    setStatus("guest");
    setSessionMessage("Session expired. Please log in again.");
    navigate("/login", { replace: true });
  }, [navigate]);

  useEffect(() => {
    setUnauthorizedHandler(handleUnauthorized);
    return () => setUnauthorizedHandler(() => {});
  }, [handleUnauthorized]);

  const login = useCallback((nextUser) => {
    setUser(nextUser);
    setStatus("authenticated");
    setSessionMessage("");
  }, []);

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } catch {
      // Clear local auth state even if the server returns 401 or is unreachable.
    } finally {
      setUser(null);
      setStatus("guest");
      setSessionMessage("");
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  const reloadProfile = useCallback(async () => {
    const response = await authApi.me(false);
    const nextUser = getUserFromResponse(response);
    setUser(nextUser);
    setStatus("authenticated");
    return nextUser;
  }, []);

  const value = useMemo(() => ({
    user, status, login, logout, reloadProfile, restoreSession,
    sessionMessage, clearSessionMessage: () => setSessionMessage("")
  }), [user, status, login, logout, reloadProfile, restoreSession, sessionMessage]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}