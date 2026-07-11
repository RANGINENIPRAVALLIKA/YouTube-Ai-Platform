import { createContext, useMemo } from "react";

export const UserContext = createContext(null);

export function UserProvider({ children }) {
  const value = useMemo(
    () => ({
      user: null,
    }),
    [],
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}
