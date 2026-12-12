import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { clearAuth, getStoredUser, loginUser, registerUser } from "../../services/auth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuth, setIsAuth] = useState(false);
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    const storedUser = getStoredUser();
    if (storedUser) {
      setUser(storedUser);
      setIsAuth(true);
    }
    setIsAuthReady(true);
  }, []);

  const login = async (credentials) => {
    const authenticatedUser = await loginUser(credentials);
    setUser(authenticatedUser);
    setIsAuth(true);
    return authenticatedUser;
  };

  const register = async (credentials) => {
    const registeredUser = await registerUser(credentials);
    setUser(registeredUser);
    setIsAuth(true);
    return registeredUser;
  };

  const logout = () => {
    clearAuth();
    setUser(null);
    setIsAuth(false);
  };

  const value = useMemo(
    () => ({ user, isAuth, isAuthReady, login, register, logout }),
    [user, isAuth, isAuthReady]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth должен использоваться внутри AuthProvider");
  return context;
}
