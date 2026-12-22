/* eslint-disable react/only-export-components */
import { createContext, useContext, useState } from "react";
import {
  clearAuth,
  getStoredUser,
  loginUser,
  registerUser,
} from "../../services/auth";

export const AuthContext = createContext(null);

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth должен использоваться внутри AuthProvider");
  }

  return context;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredUser());

  const login = async (credentials) => {
    const loggedInUser = await loginUser(credentials);
    setUser(loggedInUser);
    return loggedInUser;
  };

  const register = async (credentials) => {
    const registeredUser = await registerUser(credentials);
    setUser(registeredUser);
    return registeredUser;
  };

  const logout = () => {
    clearAuth();
    setUser(null);
  };

  const value = {
    user,
    isAuth: Boolean(user),
    isAuthenticated: Boolean(user),
    isAuthReady: true,
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}