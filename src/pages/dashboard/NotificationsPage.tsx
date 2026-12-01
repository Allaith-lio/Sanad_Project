import { Bell, CheckCheck, Loader2 } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import { useDashboard } from "../../features/dashboard/DashboardContext";
import { btnSm } from "../../components/ui/buttons";

export default function NotificationsPage() {
  const { notifications, markNotificationRead, loading, error, busyKeys } = useDashboard();

  return (
    <div className="animate-fade-up space-y-6">
      <PageHeader
        title="Notifications"
        description="Server alerts about stock, exchanges, and automatic matching."
      />
      {error && <p role="alert" className="rounded-xl border border-danger/30 bg-danger-soft p-4 text-sm text-danger">{error}</p>}
      <section className="surface-card overflow-hidden">
        {loading ? (
          <p className="p-6 text-sm text-muted">Loading notifications...</p>
        ) : notifications.length === 0 ? (
          <div className="flex flex-col items-center px-6 py-12 text-center text-sm text-muted">
            <Bell size={24} className="mb-2 text-subtle" />
            No notifications yet.
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {notifications.map((notification) => (
              <li key={notification.id} className={`flex gap-4 p-5 ${notification.is_read ? "" : "bg-primary-soft/30"}`}>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
                  <Bell size={16} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{notification.message}</p>
                  <p className="mt-1 text-xs text-muted">
                    {new Date(notification.created_at).toLocaleString()}
                  </p>
                </div>
                {!notification.is_read && (
                  <button
                    type="button"
                    onClick={() => void markNotificationRead(notification.id)}
                    disabled={busyKeys.has(`read:${notification.id}`)}
                    className={`${btnSm} shrink-0 disabled:opacity-50`}
                  >
                    {busyKeys.has(`read:${notification.id}`) ? (
                      <Loader2 size={12} className="animate-spin" />
                    ) : (
                      <CheckCheck size={14} />
                    )}
                    {busyKeys.has(`read:${notification.id}`) ? "Saving..." : "Mark read"}
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
