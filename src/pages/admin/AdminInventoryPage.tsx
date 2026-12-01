import { useEffect, useState } from "react";
import { api, apiErrorMessage } from "../../api/client";
import { useToast } from "../../context/ToastContext";
import { useConnectionStatus } from "../../context/ConnectionStatusContext";
import LoadingSpinner from "../../components/ui/LoadingSpinner";

interface Pharmacy {
  id: string;
  name: string;
  village: string;
}

interface MedicineCatalogEntry {
  id: string;
  name: string;
  scientific_name: string;
  form: string;
  strength: string;
  manufacturer: string;
}

interface AdminInventoryItem {
  id: string;
  pharmacy_id: string;
  pharmacy_name: string;
  village: string;
  pharmacy_active: boolean;
  medicine_id: string;
  medicine: {
    name: string;
    scientific_name: string;
    form: string;
    strength: string;
    manufacturer: string;
  };
  quantity: number;
  expiry_date: string;
  low_stock_threshold: number;
}

export default function AdminInventoryPage() {
  const [pharmacies, setPharmacies] = useState<Pharmacy[]>([]);
  const [catalog, setCatalog] = useState<MedicineCatalogEntry[]>([]);
  const [inventory, setInventory] = useState<AdminInventoryItem[]>([]);
  const [inventoryPharmacyFilter, setInventoryPharmacyFilter] = useState("");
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
    Promise.all([
      api.get<Pharmacy[]>("/admin/pharmacies"),
      api.get<MedicineCatalogEntry[]>("/admin/medicines"),
      api.get<AdminInventoryItem[]>("/admin/inventory"),
    ])
      .then(([pharmacyResult, catalogResult, inventoryResult]) => {
        if (!active) return;
        setPharmacies(pharmacyResult.data);
        setCatalog(catalogResult.data);
        setInventory(inventoryResult.data);
        setError("");
        setLoading(false);
      })
      .catch((caught: unknown) => {
        if (active) {
          const msg = apiErrorMessage(caught, "Failed to load inventory data");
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

  const filteredInventory = inventoryPharmacyFilter
    ? inventory.filter((item) => item.pharmacy_id === inventoryPharmacyFilter)
    : inventory;

  return (
    <div className="animate-fade-up space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold">Inventory</h1>
          <p className="mt-1 text-sm text-muted">Read-only view of every pharmacy's stock</p>
        </div>
        <button type="button" onClick={() => void load()} className="btn-secondary">
          Refresh
        </button>
      </div>

      {error && <p role="alert" className="rounded-xl border border-danger/30 bg-danger-soft p-4 text-sm text-danger">{error}</p>}

      {loading ? (
        <LoadingSpinner />
      ) : (
        <>
          <section className="surface-card overflow-hidden">
            <header className="flex flex-col gap-3 border-b border-border px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-bold">Inventory across all pharmacies</h2>
                <p className="mt-1 text-sm text-muted">
                  Only pharmacy owners can change their inventory.
                </p>
              </div>
              <select
                value={inventoryPharmacyFilter}
                onChange={(event) => setInventoryPharmacyFilter(event.target.value)}
                className="form-control w-full sm:w-64"
                aria-label="Filter inventory by pharmacy"
              >
                <option value="">All pharmacies ({inventory.length})</option>
                {pharmacies.map((pharmacy) => (
                  <option key={pharmacy.id} value={pharmacy.id}>
                    {pharmacy.name} — {pharmacy.village}
                  </option>
                ))}
              </select>
            </header>
            {filteredInventory.length === 0 ? (
              <p className="p-5 text-sm text-muted">
                {inventory.length === 0 ? "No inventory recorded yet." : "No inventory items for the selected pharmacy."}
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-border bg-surface-secondary text-[0.7rem] uppercase tracking-wider text-subtle">
                      <th className="px-5 py-3">Pharmacy</th>
                      <th className="px-5 py-3">Medicine</th>
                      <th className="px-5 py-3">Qty</th>
                      <th className="px-5 py-3">Expiry</th>
                      <th className="px-5 py-3">Min. stock</th>
                      <th className="px-5 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredInventory.map((item) => {
                      const expired = item.expiry_date < new Date().toISOString().slice(0, 10);
                      const lowStock = item.quantity <= item.low_stock_threshold;
                      return (
                        <tr key={item.id} className="border-t border-border">
                          <td className="px-5 py-3.5">
                            <p className="font-semibold">{item.pharmacy_name}</p>
                            <p className="text-xs text-muted">{item.village}</p>
                          </td>
                          <td className="px-5 py-3.5">
                            <p className="font-semibold">{item.medicine.name}</p>
                            <p className="text-xs text-muted">{item.medicine.strength} · {item.medicine.form}</p>
                          </td>
                          <td className="px-5 py-3.5 font-semibold">{item.quantity}</td>
                          <td className="px-5 py-3.5 text-muted" dir="ltr">{item.expiry_date}</td>
                          <td className="px-5 py-3.5 text-muted">{item.low_stock_threshold}</td>
                          <td className="px-5 py-3.5">
                            {expired ? (
                              <span className="status-badge status-danger">Expired</span>
                            ) : lowStock ? (
                              <span className="status-badge status-warning">Low stock</span>
                            ) : (
                              <span className="status-badge status-success">OK</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <section className="surface-card overflow-hidden">
            <header className="border-b border-border px-5 py-4">
              <h2 className="text-lg font-bold">Medicine catalog</h2>
              <p className="mt-1 text-sm text-muted">
                Read-only catalog. Pharmacy owners add new medicines themselves when recording inventory.
              </p>
            </header>
            {catalog.length === 0 ? (
              <p className="p-5 text-sm text-muted">The catalog is empty. Pharmacy owners add medicines when recording inventory.</p>
            ) : (
              <ul className="divide-y divide-border">
                {catalog.map((medicine) => (
                  <li key={medicine.id} className="grid gap-1 px-5 py-4 sm:grid-cols-2">
                    <p className="font-semibold">{medicine.name} <span className="font-normal text-muted">· {medicine.strength} · {medicine.form}</span></p>
                    <p className="text-sm text-muted sm:text-right">{medicine.scientific_name} · {medicine.manufacturer}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}
    </div>
  );
}
