import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  CircleCheck,
  CirclePlay,
  MapPin,
  Network,
  Package,
  ScanLine,
  TriangleAlert,
  Truck,
} from "lucide-react";
import SectionHeading from "../components/ui/SectionHeading";
import { useReveal } from "../hooks/useReveal";
import { useLanguage } from "../context/LanguageContext";

type Tone = "success" | "warning" | "danger" | "info";

const toneClass: Record<Tone, string> = {
  success: "status-success",
  warning: "status-warning",
  danger: "status-danger",
  info: "status-info",
};

const heroStats = [
  { value: "60 / 30d", label: "Expiry alert windows" },
  { value: "1 tap", label: "Exchange request" },
  { value: "Nearby", label: "Pharmacy matching" },
];

const painPoints = [
  {
    icon: ScanLine,
    title: "Paper-based inventory",
    text: "Ledgers and notebooks hide what is on the shelf and when it expires.",
  },
  {
    icon: Network,
    title: "No link between pharmacies",
    text: "A village pharmacy cannot see what its neighbour has in stock.",
  },
  {
    icon: TriangleAlert,
    title: "Shortages and expired stock",
    text: "Essential medicines run out in one place while they expire unused in another.",
  },
];

const steps: {
  icon: typeof ScanLine;
  title: string;
  text: string;
  link: string;
  preview: ReactNode;
}[] = [
  {
    icon: ScanLine,
    title: "Rapid Batch & Expiry Entry",
    text: "Add a medicine with its quantity, batch and expiry date. Days left are calculated automatically, so nothing sits forgotten on the back shelf.",
    link: "Add medicine",
    preview: (
      <div className="rounded-lg bg-surface-secondary p-3">
        <div className="flex justify-between text-xs">
          <span className="font-semibold">Insulin Glargine 100U</span>
          <span className="text-muted">Lot #99834</span>
        </div>
        <div className="mt-2 h-1.5 rounded-full bg-border">
          <div className="h-full w-4/5 rounded-full bg-primary" />
        </div>
        <p className="mt-1.5 text-right text-[0.7rem] text-muted">182 days left</p>
      </div>
    ),
  },
  {
    icon: Bell,
    title: "Expiry & Low-Stock Alerts",
    text: "Amber and red badges warn you 60 and 30 days before a batch expires, and when a medicine drops below your minimum quantity.",
    link: "Get alerted in time",
    preview: (
      <div className="flex flex-wrap gap-2 rounded-lg bg-surface-secondary p-3">
        <span className="status-badge status-warning">60d Amber Threshold</span>
        <span className="status-badge status-danger">30d Critical</span>
      </div>
    ),
  },
  {
    icon: Truck,
    title: "Nearby Pharmacy Exchange Request",
    text: "Missing a medicine? Send an exchange request to nearby pharmacies. Have surplus close to expiry? Offer it before it is wasted.",
    link: "Request or offer stock",
    preview: (
      <div className="flex items-center justify-between rounded-lg bg-surface-secondary p-3 text-xs">
        <span className="flex items-center gap-1.5 text-muted">
          <MapPin size={14} /> Pharmacies nearby (sample)
        </span>
        <span className="status-badge status-info">7 Ready</span>
      </div>
    ),
  },
];

type BoardRow = {
  medicine: string;
  meta: string;
  from: string;
  to: string;
  distance: string;
  quantity: string;
  batch: { label: string; tone: Tone };
  state: { label: string; tone: Tone };
  urgent?: boolean;
};

const board: BoardRow[] = [
  {
    medicine: "Salbutamol Inhaler 100mcg",
    meta: "Batch #SAL-772",
    from: "Jableh Pharmacy",
    to: "Qardaha Pharmacy",
    distance: "Latakia countryside",
    quantity: "12 Units",
    batch: { label: "48d Remaining", tone: "warning" },
    state: { label: "Exchanged", tone: "success" },
  },
  {
    medicine: "Metformin 500mg",
    meta: "Batch #GLU-901",
    from: "Al-Haffah Pharmacy",
    to: "Slunfeh Pharmacy",
    distance: "Latakia countryside",
    quantity: "40 Boxes",
    batch: { label: "90d Shelf Window", tone: "info" },
    state: { label: "Completed", tone: "info" },
  },
  {
    medicine: "Ceftriaxone 1g Vials",
    meta: "Out of stock",
    from: "Open request",
    to: "Kessab Pharmacy",
    distance: "Needs a nearby pharmacy",
    quantity: "8 Vials Needed",
    batch: { label: "Zero Units in Stock", tone: "danger" },
    state: { label: "Fulfill Request", tone: "warning" },
    urgent: true,
  },
];

export default function HomePage() {
  const { t } = useLanguage();
  const { ref: problemRef, visible: problemVisible } = useReveal<HTMLElement>();
  const { ref: howItWorksRef, visible: howItWorksVisible } = useReveal<HTMLElement>();
  const { ref: liveNetworkRef, visible: liveNetworkVisible } = useReveal<HTMLElement>();
  const { ref: ctaRef, visible: ctaVisible } = useReveal<HTMLElement>();
  const revealClass = (v: boolean) =>
    `transition-all duration-700 ease-out ${v ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`;

  return (
    <>
{/* Hero: Main */}
<section className="animate-fade-up bg-linear-to-b from-primary-soft/60 to-background">
  <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-page py-8 lg:grid-cols-[1.05fr_1fr] lg:py-12">
    <div>
      <span className="status-badge status-success">
        <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
        {t.hero.mvpBadge}
      </span>

      <h1 className="mt-4 text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-5xl">
        {t.hero.title}
      </h1>

      <p className="mt-3 max-w-xl text-base text-muted">
        {t.hero.subtitle}
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Link to="/login" className="btn-primary h-11">
          {t.hero.getStarted} <ArrowRight size={16} aria-hidden="true" />
        </Link>
        <Link to="/#how-it-works" className="btn-secondary h-11">
          <CirclePlay size={16} aria-hidden="true" /> {t.hero.howItWorks}
        </Link>
      </div>

      <dl className="mt-7 grid max-w-lg grid-cols-3 gap-3">
        <div className="surface-card px-4 py-3">
          <dd className="font-display text-xl font-bold text-primary">{heroStats[0].value}</dd>
          <dt className="text-xs text-muted">{t.stats.expiryAlertWindows}</dt>
        </div>
        <div className="surface-card px-4 py-3">
          <dd className="font-display text-xl font-bold text-primary">{heroStats[1].value}</dd>
          <dt className="text-xs text-muted">{t.stats.oneTap}</dt>
        </div>
        <div className="surface-card px-4 py-3">
          <dd className="font-display text-xl font-bold text-primary">{heroStats[2].value}</dd>
          <dt className="text-xs text-muted">{t.stats.nearby}</dt>
        </div>
      </dl>
    </div>

    <div className="relative overflow-hidden rounded-2xl shadow-2xl">
      <img
        src="/images/sanad-rural-pharmacy.jpg"
        alt="Rural pharmacy in Syria"
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
      <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
        <div className="flex items-center gap-2">
          <Network size={20} className="text-secondary" aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-wider text-white/80">
            Latakia Network
          </span>
        </div>
        <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
          Connecting Pharmacies Across Villages
        </h2>
        <p className="mt-2 max-w-sm text-sm text-white/90">
          When stock runs out in one village, a nearby pharmacy answers the call. Zero waste, zero wait.
        </p>
        <div className="mt-4 flex items-center gap-2 text-xs text-white/80">
          <CircleCheck size={14} className="text-success" aria-hidden="true" />
          <span>Live exchange requests in progress</span>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* ───────── Problem + compliance ───────── */}
      <section ref={problemRef} className={`mx-auto w-full max-w-7xl px-page py-section ${revealClass(problemVisible)}`}>
        <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
          <div className="surface-card flex gap-4 p-6">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-danger-soft text-danger">
              <MapPin size={20} />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-danger">
                {t.problems.title}
              </p>
              <p className="mt-1 text-lg font-bold">
                {t.problems.problem}
              </p>
              <p className="mt-2 text-sm text-muted">
                {t.problems.problemDesc}
              </p>
            </div>
          </div>

          <ul className="grid gap-3">
            {painPoints.map(({ icon: Icon, title, text }) => (
              <li key={title} className="surface-card flex items-start gap-3 p-4">
                <Icon size={18} className="mt-0.5 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-semibold">{title}</p>
                  <p className="text-xs text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── How it works ───────── */}
      <section ref={howItWorksRef} id="how-it-works" className={`scroll-mt-24 bg-surface py-section ${revealClass(howItWorksVisible)}`}>
        <div className="mx-auto w-full max-w-7xl px-page">
          <SectionHeading
            align="center"
            eyebrow={t.howItWorks.eyebrow}
            title={t.howItWorks.title}
            description={t.howItWorks.description}
          />

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {steps.map(({ icon: Icon, title, text, link, preview }, i) => (
              <article key={title} className="surface-card flex flex-col p-6">
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-soft font-display font-bold text-primary">
                    {i + 1}
                  </span>
                  <Icon size={20} className="text-muted" />
                </div>
                <h3 className="mt-4 text-lg font-bold">{title}</h3>
                <p className="mt-2 flex-1 text-sm text-muted">{text}</p>
                <div className="mt-5">{preview}</div>
                <p className="mt-4 flex items-center gap-1 text-xs font-semibold text-primary">
                  {link} <ArrowRight size={12} />
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Live network board ───────── */}
      <section ref={liveNetworkRef} id="live-network" className={`mx-auto w-full max-w-7xl scroll-mt-24 px-page py-section ${revealClass(liveNetworkVisible)}`}>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow={t.liveNetwork.eyebrow}
            title={t.liveNetwork.title}
          />
          <div className="flex items-center gap-3 text-xs text-muted">
            <span className="hidden md:inline">{t.liveNetwork.sampleData}</span>
            <Link to="/login" className="btn-secondary h-9 text-xs">
              {t.liveNetwork.signInToSee} <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        <div className="surface-card mt-6 overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-border text-[0.7rem] uppercase tracking-wider text-subtle">
                <th className="px-5 py-3 font-semibold">{t.liveNetwork.medicine}</th>
                <th className="px-5 py-3 font-semibold">{t.liveNetwork.route}</th>
                <th className="px-5 py-3 font-semibold">{t.liveNetwork.quantity}</th>
                <th className="px-5 py-3 font-semibold">{t.liveNetwork.batchStatus}</th>
                <th className="px-5 py-3 text-right font-semibold">{t.liveNetwork.status}</th>
              </tr>
            </thead>
            <tbody>
              {board.map((r) => (
                <tr
                  key={r.medicine}
                  className={`border-b border-border last:border-0 ${r.urgent ? "bg-danger-soft/40" : ""}`}
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                          r.urgent ? "bg-danger-soft text-danger" : "bg-primary-soft text-primary"
                        }`}
                      >
                        {r.urgent ? <TriangleAlert size={16} /> : <Package size={16} />}
                      </span>
                      <div>
                        <p className="font-semibold">{r.medicine}</p>
                        <p className={`text-xs ${r.urgent ? "font-medium text-danger" : "text-muted"}`}>
                          {r.meta}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-medium">
                      {r.from} <span className="text-subtle">→</span> {r.to}
                    </p>
                    <p className="text-xs text-muted">{r.distance}</p>
                  </td>
                  <td className="px-5 py-4 font-medium">{r.quantity}</td>
                  <td className="px-5 py-4">
                    <span className={`status-badge ${toneClass[r.batch.tone]}`}>{r.batch.label}</span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <span className={`status-badge ${toneClass[r.state.tone]}`}>{r.state.label}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ───────── CTA ───────── */}
      <section ref={ctaRef} id="cta" className={`mx-auto w-full max-w-7xl px-page pb-section ${revealClass(ctaVisible)}`}>
        <div className="rounded-3xl bg-linear-to-br from-primary to-primary-active p-8 text-primary-foreground shadow-lg sm:p-12">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
            {t.cta.badge}
          </span>
          <h2 className="mt-4 max-w-2xl text-3xl font-extrabold text-primary-foreground sm:text-4xl">
            {t.cta.title}
          </h2>
          <p className="mt-3 max-w-2xl text-primary-foreground/85">
            {t.cta.description}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              to="/login"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary-foreground px-5 text-sm font-semibold text-primary transition hover:opacity-90"
            >
              {t.cta.register} <ArrowRight size={16} />
            </Link>
            <span className="flex items-center gap-1.5 text-xs font-medium">
              <CircleCheck size={14} /> {t.cta.builtFor}
            </span>
            <span className="flex items-center gap-1.5 text-xs font-medium">
              <CircleCheck size={14} /> {t.cta.simpleSetup}
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
