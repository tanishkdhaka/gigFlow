// AuthProvider.tsx
import { useEffect, useState, useRef } from "react";
import { AuthContext } from "./AuthContext";
import type { User } from "../types/auth";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const ran = useRef(false); // StrictMode guard

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;

    fetch("http://localhost:4000/api/me", {
      credentials: "include",
    })
      .then(async (res) => {
        if (res.status === 401) {
          setUser(null);
          return;
        }
        const data = await res.json();
        setUser(data);
      })
      .catch(() => {
        setUser(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}
