import { useEffect, useState } from "react";
import { Building2, Package, RefreshCw, Repeat2 } from "lucide-react";
import { api, apiErrorMessage } from "../../api/client";
import { useToast } from "../../context/ToastContext";
import { useConnectionStatus } from "../../context/ConnectionStatusContext";
import LoadingSpinner from "../../components/ui/LoadingSpinner";

interface Stats {
  active_pharmacies: number;
  inventory_items: number;
  low_stock_count: number;
  expiring_count: number;
  active_exchanges: number;
}

export default function AdminOverviewPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);
  const { showToast } = useToast();
  const { isOnline } = useConnectionStatus();

  useEffect(() => {
    if (!isOnline) {
      setLoading(false);
      setError("Server is offline. Please check your connection.");
      return;
    }

    let active = true;
    api.get<Stats>("/admin/stats")
      .then((statsResult) => {
        if (!active) return;
        setStats(statsResult.data);
        setError("");
        setLoading(false);
      })
      .catch((caught: unknown) => {
        if (active) {
          const msg = apiErrorMessage(caught, "Failed to load system statistics");
          setError(msg);
          showToast(msg, "error");
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [reloadKey, showToast, isOnline]);

  const load = () => {
    setLoading(true);
    setError("");
    setReloadKey((key) => key + 1);
  };

  const cards = stats ? [
    { label: "Active pharmacies", value: stats.active_pharmacies, icon: Building2, tone: "bg-primary-soft text-primary" },
    { label: "Inventory items", value: stats.inventory_items, icon: Package, tone: "bg-info-soft text-info" },
    { label: "Low stock", value: stats.low_stock_count, icon: Package, tone: "bg-danger-soft text-danger" },
    { label: "Expiring soon", value: stats.expiring_count, icon: Repeat2, tone: "bg-warning-soft text-warning" },
  ] : [];

  return (
    <div className="animate-fade-up space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold">System overview</h1>
          <p className="mt-1 text-sm text-muted">View system-wide statistics and metrics</p>
        </div>
        <button type="button" onClick={() => void load()} className="btn-secondary">
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      {error && <p role="alert" className="rounded-xl border border-danger/30 bg-danger-soft p-4 text-sm text-danger">{error}</p>}

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map((card) => (
            <section key={card.label} className="surface-card p-5">
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.tone}`}>
                <card.icon size={18} />
              </span>
              <p className="mt-4 text-sm font-semibold text-muted">{card.label}</p>
              <p className="mt-1 font-display text-3xl font-extrabold">{card.value}</p>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
