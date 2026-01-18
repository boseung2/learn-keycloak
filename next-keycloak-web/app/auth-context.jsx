"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { createKeycloakClient } from "@/lib/keycloak";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const keycloakRef = useRef(null);
  const [initialized, setInitialized] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [token, setToken] = useState(null);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const keycloak = createKeycloakClient();
    keycloakRef.current = keycloak;

    keycloak.onAuthSuccess = () => {
      setAuthenticated(true);
      setToken(keycloak.token || null);
      setProfile(keycloak.tokenParsed || null);
    };

    keycloak.onAuthLogout = () => {
      setAuthenticated(false);
      setToken(null);
      setProfile(null);
    };

    keycloak.onTokenExpired = () => {
      keycloak
        .updateToken(30)
        .then(() => setToken(keycloak.token || null))
        .catch(() => keycloak.login());
    };

    keycloak
      .init({
        onLoad: "check-sso",
        pkceMethod: "S256",
        checkLoginIframe: false,
      })
      .then((isAuth) => {
        setAuthenticated(isAuth);
        setToken(keycloak.token || null);
        setProfile(keycloak.tokenParsed || null);
      })
      .finally(() => setInitialized(true));
  }, []);

  const login = useCallback(() => {
    keycloakRef.current?.login({
      redirectUri: `${window.location.origin}/`,
      prompt: "login",
    });
  }, []);

  const register = useCallback(() => {
    keycloakRef.current?.register({
      redirectUri: `${window.location.origin}/`,
      prompt: "login",
    });
  }, []);

  const logout = useCallback(() => {
    keycloakRef.current?.logout({
      redirectUri: `${window.location.origin}/`,
    });
  }, []);

  const refresh = useCallback(async () => {
    if (!keycloakRef.current) {
      return null;
    }

    try {
      const refreshed = await keycloakRef.current.updateToken(30);
      if (refreshed) {
        setToken(keycloakRef.current.token || null);
      }
      return keycloakRef.current.token || null;
    } catch {
      return null;
    }
  }, []);

  const value = {
    initialized,
    authenticated,
    token,
    profile,
    login,
    register,
    logout,
    refresh,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
