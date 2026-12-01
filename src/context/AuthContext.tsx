import { createContext, useContext, useState, type ReactNode } from "react";
import { api, apiErrorMessage, TOKEN_KEY } from "../api/client";

export interface UserProfile {
  email: string;
  name?: string;
  // Pharmacy-specific fields
  pharmacyName?: string;
  pharmacistName?: string;
  phone?: string;
  location?: string;
  latitude?: number;
  longitude?: number;
}

interface AuthContextValue {
  profile: UserProfile | null;
  role: "pharmacy" | "admin" | null;
  register: (profile: UserProfile, password: string) => Promise<"ok" | "duplicate" | "error">;
  signIn: (email: string, password: string) => Promise<boolean>;
  signOut: () => void;
  authError: (error: unknown) => string;
}

const PROFILE_KEY = "sanad-profile";
const AuthContext = createContext<AuthContextValue | null>(null);

function readProfile(): UserProfile | null {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    return raw ? (JSON.parse(raw) as UserProfile) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<UserProfile | null>(() => {
    // Read profile from localStorage on mount
    const token = localStorage.getItem(TOKEN_KEY);
    return token ? readProfile() : null;
  });
  const [role, setRole] = useState<"pharmacy" | "admin" | null>(() => {
    const saved = localStorage.getItem("sanad-role");
    return saved === "admin" || saved === "pharmacy" ? saved : null;
  });

  const register: AuthContextValue["register"] = async (p, password) => {
    try {
      await api.post("/auth/register", {
        name: p.pharmacistName,
        pharmacy_name: p.pharmacyName,
        email: p.email,
        password,
        phone: p.phone ?? "",
        village: p.location,
        latitude: p.latitude,
        longitude: p.longitude,
      });
      const ok = await signIn(p.email, password);
      if (ok) {
        localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
        setProfile(p);
        return "ok";
      }
      return "error";
    } catch (error) {
      if (error && typeof error === "object" && "response" in error) {
        const status = (error as { response?: { status?: number } }).response?.status;
        if (status === 409) return "duplicate";
      }
      return "error";
    }
  };

  const signIn: AuthContextValue["signIn"] = async (email, password) => {
    try {
      const { data } = await api.post<{ access_token: string; role: string; name?: string; pharmacy_name?: string; village?: string; phone?: string }>("/auth/login", { email, password });
      if (data.role !== "pharmacy" && data.role !== "admin") return false;
      localStorage.setItem(TOKEN_KEY, data.access_token);
      localStorage.setItem("sanad-role", data.role);
      setRole(data.role);

      // Build profile from API response
      if (data.role === "pharmacy" && data.name && data.pharmacy_name) {
        const next: UserProfile = {
          email: email.trim().toLowerCase(),
          name: data.name,
          pharmacyName: data.pharmacy_name,
          pharmacistName: data.name,
          phone: data.phone,
          location: data.village || "",
          latitude: 0,
          longitude: 0,
        };
        localStorage.setItem(PROFILE_KEY, JSON.stringify(next));
        setProfile(next);
      } else if (data.role === "admin") {
        // Admin gets a minimal profile
        const next: UserProfile = {
          email: email.trim().toLowerCase(),
          name: "Administrator",
        };
        localStorage.setItem(PROFILE_KEY, JSON.stringify(next));
        setProfile(next);
      } else {
        localStorage.removeItem(PROFILE_KEY);
        setProfile(null);
      }
      return true;
    } catch {
      return false;
    }
  };

  const signOut = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(PROFILE_KEY);
    localStorage.removeItem("sanad-role");
    setRole(null);
    setProfile(null);
  };

  return (
    <AuthContext.Provider value={{ profile, role, register, signIn, signOut, authError: apiErrorMessage }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
