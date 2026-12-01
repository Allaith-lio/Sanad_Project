import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { api } from "../../api/client";
import type { ExchangeEntry, ExchangeStatus, Medicine, Unit } from "../../types";
import { useAuth } from "../../context/AuthContext";
import { useConnectionStatus } from "../../context/ConnectionStatusContext";

export type NewMedicine = {
  name: string;
  scientificName: string;
  form: string;
  strength: string;
  manufacturer: string;
  quantity: number;
  expiry: string;
  minThreshold: number;
};

export interface MedicineCatalogEntry {
  id: string;
  name: string;
  scientific_name: string;
  form: string;
  strength: string;
  manufacturer: string;
}

interface DashboardContextValue {
  medicines: Medicine[];
  catalog: MedicineCatalogEntry[];
  exchanges: ExchangeEntry[];
  availableExchanges: ExchangeEntry[];
  notifications: NotificationEntry[];
  summary: { lowStockCount: number; expiringCount: number; pendingRequests: number };
  loading: boolean;
  error: string;
  busyKeys: ReadonlySet<string>;
  addMedicine: (medicine: NewMedicine) => Promise<void>;
  removeMedicine: (id: string) => Promise<void>;
  confirmExchange: (id: string, action: "confirm" | "dismiss") => Promise<void>;
  respondIncoming: (id: string, decision: "accepted" | "declined") => Promise<void>;
  requestExchange: (id: string) => Promise<void>;
  acceptExchange: (id: string, action: "accept" | "reject") => Promise<void>;
  completeExchange: (id: string) => Promise<void>;
  markNotificationRead: (id: string) => Promise<void>;
  refresh: () => Promise<void>;
}

export interface NotificationEntry {
  id: string;
  message: string;
  type: string;
  related_exchange_id: string | null;
  is_read: boolean;
  created_at: string;
}

interface InventoryApi {
  id: string;
  medicine_id: string;
  medicine: { name: string; scientific_name?: string; form?: string; strength?: string };
  quantity: number;
  expiry_date: string;
  low_stock_threshold: number;
}

type MedicineCatalogApi = MedicineCatalogEntry;

interface ExchangeApi {
  id: string;
  medicine: string;
  quantity: number;
  reason: "low_stock" | "expiring";
  status: "awaiting_owner" | "pending" | "accepted" | "rejected" | "failed" | "dismissed" | "completed";
  requester_pharmacy?: string;
  provider_pharmacy?: string | null;
  village?: string;
  provider_village?: string | null;
  distance_km?: number | null;
  created_at: string;
  requester_phone?: string;
  provider_phone?: string;
}

const statusMap = (status: ExchangeApi["status"]): ExchangeStatus => {
  if (status === "awaiting_owner") return "awaiting_owner";
  if (status === "pending") return "pending";
  if (status === "accepted") return "accepted";
  if (status === "completed") return "completed";
  if (status === "dismissed" || status === "rejected" || status === "failed") return "declined";
  if (status === "open") return "open";
  if (status === "requested") return "claimed";
  return "claimed";
};

function errorText(error: unknown) {
  if (error && typeof error === "object" && "response" in error) {
    const response = (error as { response?: { data?: { message?: string | string[] } } }).response;
    const message = response?.data?.message;
    if (Array.isArray(message)) return message.join(", ");
    if (message) return message;
  }
  return "The server could not complete the request.";
}

const DashboardContext = createContext<DashboardContextValue | null>(null);

export function DashboardProvider({ children }: { children: ReactNode }) {
  const { profile } = useAuth();
  const { isOnline } = useConnectionStatus();
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [catalog, setCatalog] = useState<MedicineCatalogEntry[]>([]);
  const [exchanges, setExchanges] = useState<ExchangeEntry[]>([]);
  const [availableExchanges, setAvailableExchanges] = useState<ExchangeEntry[]>([]);
  const [notifications, setNotifications] = useState<NotificationEntry[]>([]);
  const [summary, setSummary] = useState({ lowStockCount: 0, expiringCount: 0, pendingRequests: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyKeys, setBusyKeys] = useState<ReadonlySet<string>>(new Set());

  const runAction = async (key: string, fn: () => Promise<void>) => {
    setBusyKeys((prev) => new Set(prev).add(key));
    try {
      await fn();
    } finally {
      setBusyKeys((prev) => {
        const next = new Set(prev);
        next.delete(key);
        return next;
      });
    }
  };

  const refresh = useCallback(async () => {
    if (!isOnline) {
      setLoading(false);
      setError("Server is offline. Please check your connection.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const [inventory, catalogResult, incoming, outgoing, available, notice, dash] = await Promise.all([
        api.get<InventoryApi[]>("/inventory"),
        api.get<MedicineCatalogApi[]>("/inventory/catalog"),
        api.get<ExchangeApi[]>("/exchanges/incoming"),
        api.get<ExchangeApi[]>("/exchanges/outgoing"),
        api.get<ExchangeApi[]>("/exchanges/available"),
        api.get<NotificationEntry[]>("/notifications"),
        api.get<{ low_stock_count: number; expiring_count: number; pending_requests: number }>("/dashboard"),
      ]);

      setMedicines(inventory.data.map((item) => ({
        id: item.id,
        name: item.medicine.name,
        batch: item.medicine_id,
        quantity: item.quantity,
        unit: "Boxes" as Unit,
        expiry: item.expiry_date,
        minThreshold: item.low_stock_threshold,
        listed: false,
      })));
      setCatalog(catalogResult.data);
      setExchanges([
        ...incoming.data.map((entry): ExchangeEntry => ({
          id: entry.id,
          kind: "incoming",
          medicine: entry.medicine,
          quantity: entry.quantity,
          unit: "Boxes",
          pharmacy: entry.requester_pharmacy ?? "Requester pharmacy",
          area: entry.village ?? "",
          urgency: entry.reason === "low_stock" ? "urgent" : "normal",
          status: statusMap(entry.status),
        })),
        ...outgoing.data.map((entry): ExchangeEntry => ({
          id: entry.id,
          kind: "outgoing",
          medicine: entry.medicine,
          quantity: entry.quantity,
          unit: "Boxes",
          pharmacy: entry.provider_pharmacy ?? "Open for requests",
          area: entry.provider_village ?? "",
          urgency: entry.reason === "low_stock" ? "urgent" : "normal",
          status: statusMap(entry.status),
        })),
      ]);
      setAvailableExchanges(
        available.data.map((entry): ExchangeEntry => ({
          id: entry.id,
          kind: "available",
          medicine: entry.medicine,
          quantity: entry.quantity,
          unit: "Boxes",
          pharmacy: entry.requester_pharmacy ?? "Requester pharmacy",
          area: entry.village ?? "",
          urgency: entry.reason === "low_stock" ? "urgent" : "normal",
          status: statusMap(entry.status),
        }))
      );
      setNotifications(notice.data);
      setSummary({
        lowStockCount: dash.data.low_stock_count,
        expiringCount: dash.data.expiring_count,
        pendingRequests: dash.data.pending_requests,
      });
    } catch (caught) {
      setError(errorText(caught));
    } finally {
      setLoading(false);
    }
  }, [isOnline]);

  useEffect(() => {
    if (profile) void refresh();
  }, [profile, refresh]);

  const addMedicine: DashboardContextValue["addMedicine"] = (medicine) =>
    runAction("add-medicine", async () => {
      await api.post("/inventory", {
        name: medicine.name,
        scientificName: medicine.scientificName,
        form: medicine.form,
        strength: medicine.strength,
        manufacturer: medicine.manufacturer,
        quantity: medicine.quantity,
        expiry_date: medicine.expiry,
        low_stock_threshold: medicine.minThreshold,
      });
      await refresh();
    });

  const removeMedicine: DashboardContextValue["removeMedicine"] = (id) =>
    runAction(`remove:${id}`, async () => {
      await api.delete(`/inventory/${id}`);
      await refresh();
    });

  const confirmExchange: DashboardContextValue["confirmExchange"] = (id, action) =>
    runAction(`ex:${id}:${action}`, async () => {
      await api.patch(`/exchanges/${id}/confirm`, { action });
      await refresh();
    });

  const respondIncoming: DashboardContextValue["respondIncoming"] = (id, decision) => {
    const action = decision === "accepted" ? "accept" : "reject";
    return runAction(`ex:${id}:${action}`, async () => {
      await api.patch(`/exchanges/${id}/accept`, { action });
      await refresh();
    });
  };

  const requestExchange: DashboardContextValue["requestExchange"] = (id) =>
    runAction(`ex:${id}:request`, async () => {
      await api.post(`/exchanges/${id}/request`);
      await refresh();
    });

  const acceptExchange: DashboardContextValue["acceptExchange"] = (id, action) =>
    runAction(`ex:${id}:${action}`, async () => {
      await api.patch(`/exchanges/${id}/accept`, { action });
      await refresh();
    });

  const completeExchange: DashboardContextValue["completeExchange"] = (id) =>
    runAction(`ex:${id}:complete`, async () => {
      await api.patch(`/exchanges/${id}/complete`);
      await refresh();
    });

  const markNotificationRead: DashboardContextValue["markNotificationRead"] = (id) =>
    runAction(`read:${id}`, async () => {
      await api.patch(`/notifications/${id}/read`);
      await refresh();
    });

  return (
    <DashboardContext.Provider value={{
      medicines, catalog, exchanges, availableExchanges, notifications, summary, loading, error, busyKeys,
      addMedicine, removeMedicine, confirmExchange, respondIncoming,
      requestExchange, acceptExchange, completeExchange, markNotificationRead, refresh,
    }}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) throw new Error("useDashboard must be used within a DashboardProvider");
  return ctx;
}
