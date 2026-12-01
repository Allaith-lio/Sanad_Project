import { useMemo, useState } from "react";
import { Loader2, Package, Search, Trash2 } from "lucide-react";
import { useDashboard } from "../dashboard/DashboardContext";
import EmptyState from "../../components/ui/EmptyState";
import { btnSmDanger } from "../../components/ui/buttons";
import {
  daysLabel,
  daysUntil,
  formatDate,
  isExpired,
  isExpiringSoon,
  isLowStock,
  medicineStatus,
  toneClass,
} from "../../utils/expiry";
import type { Medicine } from "../../types";
import { useToast } from "../../context/ToastContext";
import { apiErrorMessage } from "../../api/client";

type Filter = "all" | "expiring" | "low" | "expired";

const filters: { id: Filter; label: string; test: (m: Medicine) => boolean }[] = [
  { id: "all", label: "All", test: () => true },
  { id: "expiring", label: "Expiring soon", test: isExpiringSoon },
  { id: "low", label: "Low stock", test: isLowStock },
  { id: "expired", label: "Expired", test: isExpired },
];

export default function InventoryTab() {
  const { medicines, removeMedicine, busyKeys } = useDashboard();
  const { showToast } = useToast();
  const [query, setQuery] = useState("");

  const handleRemove = async (m: Medicine) => {
    if (!window.confirm(`Remove ${m.name}${m.batch ? ` (${m.batch})` : ""} from inventory?`)) return;
    try {
      await removeMedicine(m.id);
      showToast("Medicine removed successfully", "success");
    } catch (error) {
      showToast(apiErrorMessage(error, "Could not remove this medicine."), "error");
    }
  };
  const [filter, setFilter] = useState<Filter>("all");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const test = filters.find((f) => f.id === filter)?.test ?? (() => true);
    return medicines
      .filter((m) => test(m) && (!q || m.name.toLowerCase().includes(q) || m.batch.toLowerCase().includes(q)))
      .sort((a, b) => daysUntil(a.expiry) - daysUntil(b.expiry));
  }, [medicines, query, filter]);

  return (
    <div className="surface-card overflow-hidden">
      {/* toolbar */}
      <div className="flex flex-col gap-3 border-b border-border p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative lg:w-80">
          <Search size={16} className="pointer-events-none absolute left-3 top-3 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search medicine or batch ID"
            aria-label="Search medicines"
            className="form-control pl-9"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {filters.map((f) => {
            const count = medicines.filter(f.test).length;
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f.id)}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-surface text-muted hover:text-foreground"
                }`}
              >
                {f.label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {rows.length === 0 ? (
        <EmptyState
          icon={<Package size={22} />}
          title={medicines.length === 0 ? "No medicines yet" : "No medicines match"}
          text={
            medicines.length === 0
              ? "Add your first medicine to start tracking stock and expiry dates."
              : "Try a different search or filter."
          }
        />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-secondary text-[0.7rem] uppercase tracking-wider text-subtle">
                <th className="px-5 py-3 font-semibold">Medicine</th>
                <th className="px-5 py-3 font-semibold">Batch</th>
                <th className="px-5 py-3 font-semibold">Stock</th>
                <th className="px-5 py-3 font-semibold">Expiry</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((m) => {
                const days = daysUntil(m.expiry);
                const status = medicineStatus(m);
                return (
                  <tr key={m.id} className="border-t border-border transition-colors hover:bg-surface-secondary/60">
                    <td className="px-5 py-3.5 font-semibold">{m.name}</td>
                    <td className="whitespace-nowrap px-5 py-3.5 font-mono text-xs text-muted">{m.batch || "—"}</td>
                    <td className="px-5 py-3.5">
                      <span className={isLowStock(m) ? "font-semibold text-danger" : "font-medium"}>
                        {m.quantity} {m.unit}
                      </span>
                      <p className="text-xs text-subtle">min {m.minThreshold}</p>
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5">
                      {formatDate(m.expiry)}
                      <p className="text-xs text-subtle">{daysLabel(days)}</p>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={`status-badge ${toneClass[status.tone]}`}>{status.label}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => void handleRemove(m)}
                          disabled={busyKeys.has(`remove:${m.id}`)}
                          aria-label={`Remove ${m.name}`}
                          className={`${btnSmDanger} w-10 h-10 px-0 disabled:opacity-50`}
                        >
                          {busyKeys.has(`remove:${m.id}`) ? (
                            <Loader2 size={18} className="animate-spin" />
                          ) : (
                            <Trash2 size={20} />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <p className="border-t border-border px-5 py-3 text-xs text-muted">
        Showing {rows.length} of {medicines.length} tracked medicines
      </p>
    </div>
  );
}
