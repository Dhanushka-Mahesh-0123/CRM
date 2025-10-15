import jwtDecode from "jwt-decode";
import { useState, useContext, createContext, useEffect } from "react";

const AuthContext = createContext();

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}
export const AuthProvider = ({ children }) => {
  // Reactive authentication state
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(
    () => localStorage.getItem("access_token") || null
  );

  useEffect(() => {
    initAuth();
  }, []);

  const initAuth = () => {
    console.log("Initializing auth...");
    const storedToken = localStorage.getItem("access_token");
    
    if (storedToken) {
    try{  const decoded = jwtDecode(storedToken);
      if (decoded.exp * 1000 < Date.now()) {
        console.log("Token expired");
          clearAuth();
          window.location.href = "/";
          return false;
      }
      setUser({
        id: decoded.id,
        name: decoded.name,
        role: decoded.role,
      });
      setToken(storedToken);
      localStorage.setItem("user", JSON.stringify(user));
      return true;
    } catch (error) {
      console.error("Error decoding token:", error);
      clearAuth();
      return false;
    }
  }
    return false;
  };

  const clearAuth = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user");
    // setIsAuthenticated(false);
    setUser(null);
    setToken(null);
  };

  // Clear authentication data
  const logout = () => {
    clearAuth();
    window.location.href = "/";
  };

  const isTokenValid = () => {
    const storedToken = localStorage.getItem("access_token");
    if (!storedToken) return false;

    try {
      const decoded = jwtDecode(storedToken);
      return decoded.exp * 1000 > Date.now();
    } catch {
      return false;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user && isTokenValid(),
        logout,
        isTokenValid,
        initAuth
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
