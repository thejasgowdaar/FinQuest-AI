import React, { createContext, useContext } from "react";

const AuthContext = createContext({ currentUser: null });

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  return (
    <AuthContext.Provider value={{ currentUser: null }}>
      {children}
    </AuthContext.Provider>
  );
}
