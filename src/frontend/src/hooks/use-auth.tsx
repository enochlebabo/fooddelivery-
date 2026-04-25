import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useCallback, useEffect } from "react";
import { useAuthStore } from "../store/auth";
import type { UserProfile } from "../types";

export function useAuth() {
  const {
    login,
    clear,
    loginStatus,
    identity,
    isAuthenticated: iiAuthenticated,
  } = useInternetIdentity();
  const {
    principal,
    profile,
    isLoading,
    setAuth,
    setProfile,
    clearAuth,
    setLoading,
  } = useAuthStore();

  useEffect(() => {
    if (loginStatus === "initializing") {
      setLoading(true);
    } else {
      // Non-initializing means we know the state
      if (iiAuthenticated && identity) {
        const p = identity.getPrincipal().toString();
        setAuth(p);
      } else if (!iiAuthenticated) {
        clearAuth();
      }
      setLoading(false);
    }
  }, [loginStatus, identity, iiAuthenticated, setAuth, clearAuth, setLoading]);

  const logout = useCallback(() => {
    clear();
    clearAuth();
  }, [clear, clearAuth]);

  const updateProfile = useCallback(
    (p: UserProfile) => {
      setProfile(p);
    },
    [setProfile],
  );

  return {
    isAuthenticated: iiAuthenticated,
    principal,
    profile,
    isLoading,
    login,
    logout,
    updateProfile,
    loginStatus,
  };
}
