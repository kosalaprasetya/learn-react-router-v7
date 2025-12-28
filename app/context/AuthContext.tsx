import { createContext, useState } from "react";

export const AuthContext = createContext({});

const AuthContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [authState, setAuthState] = useState({});
  const contextValue = {
    authState,
    setAuthState,
    message: "Hello from AuthContext",
  };
  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};

export default AuthContextProvider;
