import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { getCurrentUser, signOut as localSignOut, LocalUser } from "@/lib/storage";

interface AuthContextType {
  user: LocalUser | null;
  loading: boolean;
  signOut: () => void;
  refresh: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  signOut: () => {},
  refresh: () => {},
});

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<LocalUser | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = () => {
    setUser(getCurrentUser());
  };

  useEffect(() => {
    setUser(getCurrentUser());
    setLoading(false);
  }, []);

  const handleSignOut = () => {
    localSignOut();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signOut: handleSignOut, refresh }}>
      {children}
    </AuthContext.Provider>
  );
}
