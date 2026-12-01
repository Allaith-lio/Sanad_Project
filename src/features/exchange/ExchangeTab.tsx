import type { ReactNode } from "react";
import { Check, Inbox, Loader2, MapPin, Send, X } from "lucide-react";
import { useDashboard } from "../dashboard/DashboardContext";
import { btnSm, btnSmPrimary } from "../../components/ui/buttons";
import { toneClass, type Tone } from "../../utils/expiry";
import { useToast } from "../../context/ToastContext";
import { apiErrorMessage } from "../../api/client";
import type { ExchangeEntry, ExchangeStatus } from "../../types";

const statusTone: Record<ExchangeStatus, { label: string; tone: Tone }> = {
  awaiting_owner: { label: "Needs confirmation", tone: "warning" },
  pending: { label: "Pending", tone: "warning" },
  accepted: { label: "Accepted", tone: "success" },
  declined: { label: "Declined", tone: "danger" },
  completed: { label: "Completed", tone: "success" },
  open: { label: "Open", tone: "info" },
  claimed: { label: "Requested", tone: "warning" },
};

function Column({ title, icon, count, children }: { title: string; icon: ReactNode; count: number; children: ReactNode }) {
  return (
    <section className="surface-card flex flex-col">
      <header className="flex items-center justify-between border-b border-border px-5 py-4">
        <h3 className="flex items-center gap-2.5 text-base font-bold">
          <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${
            title === "Incoming requests"
              ? "bg-info-soft text-info"
              : title === "Your requests & offers"
                ? "bg-primary-soft text-primary"
                : "bg-warning-soft text-warning"
          }`}>
            {icon}
          </span>
          {title}
        </h3>
        <span className="rounded-full bg-surface-secondary px-2 text-xs font-bold leading-5 text-muted">{count}</span>
      </header>
      <ul className="flex-1 space-y-3 p-4">{children}</ul>
    </section>
  );
}

function Empty({ text }: { text: string }) {
  return <li className="rounded-xl border border-dashed border-border px-4 py-8 text-center text-sm text-muted">{text}</li>;
}

function Card({ entry, children }: { entry: ExchangeEntry; children?: ReactNode }) {
  const status = statusTone[entry.status];
  return (
    <li className="rounded-xl border border-border bg-surface-secondary/50 p-4 transition-all hover:-translate-y-0.5 hover:border-border-strong hover:shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="font-bold leading-snug">{entry.medicine}</p>
          <p className="text-sm text-muted">
            {entry.quantity} {entry.unit}
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1">
          <span className={`status-badge ${toneClass[status.tone]}`}>{status.label}</span>
          {entry.urgency === "urgent" && <span className="status-badge status-danger">Urgent</span>}
        </div>
      </div>

      {entry.senderName && (
        <p className="mt-1 text-xs font-medium text-foreground">
          From {entry.senderName}
          {entry.senderArea && <span className="text-muted"> · {entry.senderArea}</span>}
        </p>
      )}
      {(entry.area || entry.pharmacy) && (
        <p className="mt-2 flex items-center gap-1.5 text-xs text-muted">
          <MapPin size={13} className="shrink-0" />
          {entry.pharmacy}
          {entry.area && ` · ${entry.area}`}
        </p>
      )}
      {entry.note && <p className="mt-2 text-xs italic text-muted">“{entry.note}”</p>}
      {children && <div className="mt-3 flex flex-wrap gap-2">{children}</div>}
    </li>
  );
}

export default function ExchangeTab() {
  const { exchanges, availableExchanges, confirmExchange, requestExchange, acceptExchange, completeExchange, busyKeys } = useDashboard();
  const { showToast } = useToast();
  const run = async (action: () => Promise<void>, success: string, failure: string) => {
    try {
      await action();
      showToast(success, "success");
    } catch (error) {
      showToast(apiErrorMessage(error, failure), "error");
    }
  };
  const busy = (key: string) => busyKeys.has(key);
  const cardBusy = (id: string) => [...busyKeys].some((k) => k.startsWith(`ex:${id}:`));

  const incoming = exchanges.filter((e) => e.kind === "incoming");
  const mine = exchanges.filter((e) => e.kind === "outgoing" || e.kind === "own-offer");
  const available = availableExchanges.filter((e) => e.kind === "available");
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          Confirm alerts, browse available exchanges, and complete accepted exchanges.
        </p>
      </div>

      <div className="grid gap-4 xl:grid-cols-4">
        <Column title="Your alerts" icon={<Inbox size={18} />} count={mine.filter(e => e.status === "awaiting_owner").length}>
          {mine.filter(e => e.status === "awaiting_owner").length === 0 && <Empty text="No alerts need your confirmation." />}
          {mine.filter(e => e.status === "awaiting_owner").map((e) => (
            <Card key={e.id} entry={e}>
              <button
                type="button"
                onClick={() => run(() => confirmExchange(e.id, "confirm"), "Exchange confirmed and opened", "Could not confirm this exchange.")}
                disabled={cardBusy(e.id)}
                className={`${btnSmPrimary} disabled:opacity-50`}
              >
                {busy(`ex:${e.id}:confirm`) && <Loader2 size={12} className="animate-spin" />}
                Confirm & Open
              </button>
              <button
                type="button"
                onClick={() => run(() => confirmExchange(e.id, "dismiss"), "Alert dismissed", "Could not dismiss this alert.")}
                disabled={cardBusy(e.id)}
                className={`${btnSm} disabled:opacity-50`}
              >
                {busy(`ex:${e.id}:dismiss`) && <Loader2 size={12} className="animate-spin" />}
                <X size={14} /> Dismiss
              </button>
            </Card>
          ))}
        </Column>

        <Column title="Available exchanges" icon={<Send size={18} />} count={available.length}>
          {available.length === 0 && <Empty text="No open exchanges available." />}
          {available.map((e) => (
            <Card key={e.id} entry={e}>
              <button
                type="button"
                onClick={() => run(() => requestExchange(e.id), "Exchange requested successfully", "Could not request this exchange.")}
                disabled={busy(`ex:${e.id}:request`)}
                className={`${btnSmPrimary} disabled:opacity-50`}
              >
                {busy(`ex:${e.id}:request`) && <Loader2 size={12} className="animate-spin" />}
                Request Exchange
              </button>
            </Card>
          ))}
        </Column>

        <Column title="Incoming requests" icon={<Inbox size={18} />} count={incoming.length}>
          {incoming.length === 0 && <Empty text="No pharmacy is asking for stock right now." />}
          {incoming.map((e) => (
            <Card key={e.id} entry={e}>
              {e.status === "claimed" && (
                <>
                  <button
                    type="button"
                    onClick={() => run(() => acceptExchange(e.id, "accept"), "Exchange accepted", "Could not accept this exchange.")}
                    disabled={cardBusy(e.id)}
                    className={`${btnSmPrimary} disabled:opacity-50`}
                  >
                    {busy(`ex:${e.id}:accept`) && <Loader2 size={12} className="animate-spin" />}
                    <Check size={14} /> Accept
                  </button>
                  <button
                    type="button"
                    onClick={() => run(() => acceptExchange(e.id, "reject"), "Exchange declined", "Could not decline this exchange.")}
                    disabled={cardBusy(e.id)}
                    className={`${btnSm} disabled:opacity-50`}
                  >
                    {busy(`ex:${e.id}:reject`) && <Loader2 size={12} className="animate-spin" />}
                    <X size={14} /> Decline
                  </button>
                  <p className="w-full text-xs text-muted">A pharmacy wants to exchange with you.</p>
                </>
              )}
              {e.status === "accepted" && (
                <button
                  type="button"
                  onClick={() => run(() => completeExchange(e.id), "Exchange completed successfully", "Could not complete this exchange.")}
                  disabled={busy(`ex:${e.id}:complete`)}
                  className={`${btnSmPrimary} disabled:opacity-50`}
                >
                  {busy(`ex:${e.id}:complete`) && <Loader2 size={12} className="animate-spin" />}
                  Complete exchange
                </button>
              )}
            </Card>
          ))}
        </Column>

        <Column title="Your requests" icon={<Send size={18} />} count={mine.filter(e => e.status !== "awaiting_owner").length}>
          {mine.filter(e => e.status !== "awaiting_owner").length === 0 && <Empty text="No outgoing exchange requests." />}
          {mine.filter(e => e.status !== "awaiting_owner").map((e) => (
            <Card key={e.id} entry={e}>
              {e.status === "accepted" && (
                <button
                  type="button"
                  onClick={() => run(() => completeExchange(e.id), "Exchange completed successfully", "Could not complete this exchange.")}
                  disabled={busy(`ex:${e.id}:complete`)}
                  className={`${btnSmPrimary} disabled:opacity-50`}
                >
                  {busy(`ex:${e.id}:complete`) && <Loader2 size={12} className="animate-spin" />}
                  Complete exchange
                </button>
              )}
              <p className="w-full text-[0.7rem] font-semibold uppercase tracking-wider text-subtle">
                {e.kind === "own-offer" ? "Surplus offer" : "Your request"}
              </p>
            </Card>
          ))}
        </Column>
      </div>
    </div>
  );
}
