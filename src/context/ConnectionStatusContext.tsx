import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

interface ConnectionStatusContextValue {
  isOnline: boolean;
}

const ConnectionStatusContext = createContext<ConnectionStatusContextValue | null>(null);

export function ConnectionStatusProvider({ children }: { children: ReactNode }) {
  const [isOnline, setIsOnline] = useState(true);

  // Check server connection periodically
  useEffect(() => {
    const checkConnection = async () => {
      try {
        const response = await fetch("/api", { method: "HEAD" });
        setIsOnline(response.ok);
      } catch {
        setIsOnline(false);
      }
    };

    checkConnection();
    const interval = setInterval(checkConnection, 30000); // Check every 30 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <ConnectionStatusContext.Provider value={{ isOnline }}>
      {children}
    </ConnectionStatusContext.Provider>
  );
}

export function useConnectionStatus() {
  const ctx = useContext(ConnectionStatusContext);
  if (!ctx) throw new Error("useConnectionStatus must be used within ConnectionStatusProvider");
  return ctx;
}
