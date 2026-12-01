import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { api, apiErrorMessage } from "../../api/client";
import { useToast } from "../../context/ToastContext";
import { useConnectionStatus } from "../../context/ConnectionStatusContext";
import LoadingSpinner from "../../components/ui/LoadingSpinner";

interface Pharmacy {
  id: string;
  name: string;
  phone: string;
  village: string;
  is_active: boolean;
  created_at: string;
}

export default function AdminPharmaciesPage() {
  const [pharmacies, setPharmacies] = useState<Pharmacy[]>([]);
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
    api.get<Pharmacy[]>("/admin/pharmacies")
      .then((pharmacyResult) => {
        if (!active) return;
        setPharmacies(pharmacyResult.data);
        setError("");
        setLoading(false);
      })
      .catch((caught: unknown) => {
        if (active) {
          const msg = apiErrorMessage(caught, "Failed to load pharmacies");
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

  return (
    <div className="animate-fade-up space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold">Pharmacies</h1>
          <p className="mt-1 text-sm text-muted">{pharmacies.length} registered pharmacies</p>
        </div>
        <button type="button" onClick={() => void load()} className="btn-secondary">
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      {error && <p role="alert" className="rounded-xl border border-danger/30 bg-danger-soft p-4 text-sm text-danger">{error}</p>}

      {loading ? (
        <LoadingSpinner />
      ) : (
        <section className="surface-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-surface-secondary text-[0.7rem] uppercase tracking-wider text-subtle">
                  <th className="px-5 py-3">Pharmacy</th>
                  <th className="px-5 py-3">Village</th>
                  <th className="px-5 py-3">Phone</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {pharmacies.map((pharmacy) => (
                  <tr key={pharmacy.id} className="border-t border-border">
                    <td className="px-5 py-3.5 font-semibold">{pharmacy.name}</td>
                    <td className="px-5 py-3.5 text-muted">{pharmacy.village}</td>
                    <td className="px-5 py-3.5 text-muted" dir="ltr">{pharmacy.phone}</td>
                    <td className="px-5 py-3.5">
                      <span className={`status-badge ${pharmacy.is_active ? "status-success" : "status-danger"}`}>
                        {pharmacy.is_active ? "Active" : "Deactivated"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
