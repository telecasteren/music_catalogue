import { useEffect, useState } from "react";
import { authApi } from "../api";
import type { AuthUser } from "../types";

export const useAuth = () => {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    authApi
      .me()
      .then(setUser)
      .catch(() => setUser(null));
  }, []);

  const login = async (username: string, password: string) => {
    const logInUser = await authApi.login(username, password);
    setUser(logInUser);
  };

  const logout = async () => {
    await authApi.logout();
    setUser(null);
  };

  return { user, isAdmin: user?.role === "ADMIN", login, logout };
};
