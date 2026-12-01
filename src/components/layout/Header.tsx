import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ChevronDown, LayoutDashboard, Menu, Moon, Sun, X } from "lucide-react";
import Logo from "../Logo";
import { NAV_ITEMS } from "../../data/navigation";
import { useTheme } from "../../context/ThemeContext";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";

const baseLink =
  "rounded-full px-4 py-2 text-sm font-medium transition-colors duration-150 hover:bg-surface-secondary hover:text-foreground";
const idleLink = `${baseLink} text-muted`;
const activeLink = "rounded-full bg-primary-soft px-4 py-2 text-sm font-semibold text-primary";

export default function Header() {
  const { isDarkMode, toggleTheme } = useTheme();
  const { profile, role, signOut } = useAuth();
  const { t, language, toggleLanguage } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the profile menu on outside click / Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const close = () => setOpen(false);

  const handleSignOut = () => {
    setMenuOpen(false);
    signOut();
    window.location.href = "/login";
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b transition-all duration-200 ${
          scrolled
            ? "border-border bg-background/85 shadow-sm backdrop-blur-xl"
            : "border-transparent bg-background/70 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-page lg:grid lg:grid-cols-[1fr_auto_1fr]">
          {/* Brand */}
          <Link to="/" onClick={close} className="flex items-center gap-2.5" aria-label="Sanad home">
            <Logo
              showBadge={false}
              className="p-1! shadow-none"
              imgClassName="h-8! w-8!"
            />
            <span className="flex flex-col leading-none">
              <span className="font-display text-lg font-extrabold tracking-tight">
                Sanad <span className="text-primary">| سند</span>
              </span>
              <span className="mt-1 hidden text-[0.65rem] font-medium uppercase tracking-wider text-muted sm:block">
                Rural Pharmacy Network
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const label = item.labelKey ? t.nav[item.labelKey] : item.label;
              return item.kind === "page" ? (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) => (isActive ? activeLink : idleLink)}
                >
                  {label}
                </NavLink>
              ) : (
                <Link key={item.label} to={item.to} className={idleLink}>
                  {label}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2">
            <div className="flex h-10 items-center gap-1 text-sm font-semibold">
              <button
                type="button"
                onClick={() => language !== "en" && toggleLanguage()}
                className={`rounded-full px-4 py-2 transition-colors ${
                  language === "en"
                    ? "bg-primary-soft text-primary"
                    : "text-muted hover:text-foreground"
                }`}
              >
                EN
              </button>
              <span className="text-border">|</span>
              <button
                type="button"
                onClick={() => language !== "ar" && toggleLanguage()}
                className={`rounded-full px-4 py-2 transition-colors ${
                  language === "ar"
                    ? "bg-primary-soft text-primary"
                    : "text-muted hover:text-foreground"
                }`}
              >
                AR
              </button>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDarkMode ? "Switch to light theme" : "Switch to dark theme"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors hover:text-foreground"
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {profile || role ? (
              <div className="relative" ref={menuRef}>
                <button
                  type="button"
                  onClick={() => setMenuOpen((o) => !o)}
                  aria-expanded={menuOpen}
                  aria-haspopup="menu"
                  className="flex items-center gap-2.5 rounded-full border border-border bg-surface py-1.5 pl-1.5 pr-2.5 transition-colors hover:border-border-strong"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-soft text-xs font-bold text-primary">
                    {(profile?.name || profile?.email || "U").trim().charAt(0).toUpperCase()}
                  </span>
                  <span className="hidden max-w-44 text-left leading-tight sm:block">
                    <span className="block truncate text-sm font-semibold">{profile?.name || profile?.email}</span>
                    <span className="block truncate text-xs text-muted">{profile?.email}</span>
                  </span>
                  <ChevronDown
                    size={15}
                    className={`text-muted transition-transform ${menuOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {menuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 top-full z-40 mt-2 w-72 animate-scale-in overflow-hidden rounded-xl border border-border bg-surface-elevated shadow-dropdown"
                  >
                    <div className="border-b border-border p-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-soft text-xs font-bold text-primary">
                          {(profile?.name || profile?.email || "U").trim().charAt(0).toUpperCase()}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold">{profile?.name || profile?.email}</p>
                          <p className="truncate text-xs text-muted">{profile?.email}</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-1.5">
                      <Link
                        to={role === "admin" ? "/admin" : "/dashboard"}
                        role="menuitem"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold text-muted transition-colors hover:bg-surface-secondary hover:text-foreground"
                      >
                        <LayoutDashboard size={16} /> {t.header.openDashboard}
                      </Link>
                      <button
                        type="button"
                        role="menuitem"
                        onClick={handleSignOut}
                        className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold text-danger transition-colors hover:bg-danger-soft"
                      >
                        <X size={16} /> {t.header.signOut}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden h-10 items-center rounded-lg px-4 text-sm font-semibold transition-colors hover:bg-surface-secondary sm:inline-flex"
              >
                {t.nav.signIn}
              </Link>
            )}

            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface lg:hidden"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile panel */}
        {open && (
          <div className="border-t border-border bg-background lg:hidden">
            <nav aria-label="Mobile" className="mx-auto flex max-w-7xl flex-col gap-1 px-page py-4">
              {NAV_ITEMS.map((item) => {
                const label = item.labelKey ? t.nav[item.labelKey] : item.label;
                return (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    end={item.to === "/"}
                    onClick={close}
                    className={({ isActive }) =>
                      `rounded-lg px-4 py-3 text-sm font-medium ${
                        isActive && item.kind === "page"
                          ? "bg-primary-soft font-semibold text-primary"
                          : "text-foreground hover:bg-surface-secondary"
                      }`
                    }
                  >
                    {label}
                  </NavLink>
                );
              })}
              <div className="mt-3 flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <div className="flex h-10 flex-1 items-center justify-center gap-2 text-sm font-semibold">
                    <button
                      type="button"
                      onClick={() => language !== "en" && toggleLanguage()}
                      className={`rounded-full px-4 py-2 transition-colors ${
                        language === "en"
                          ? "bg-primary-soft text-primary"
                          : "text-muted hover:text-foreground"
                      }`}
                    >
                      EN
                    </button>
                    <span className="text-border">|</span>
                    <button
                      type="button"
                      onClick={() => language !== "ar" && toggleLanguage()}
                      className={`rounded-full px-4 py-2 transition-colors ${
                        language === "ar"
                          ? "bg-primary-soft text-primary"
                          : "text-muted hover:text-foreground"
                      }`}
                    >
                      AR
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label={isDarkMode ? "Switch to light theme" : "Switch to dark theme"}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors hover:text-foreground"
                  >
                    {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
                  </button>
                </div>
                {profile || role ? (
                  <>
                    <Link to={role === "admin" ? "/admin" : "/dashboard"} onClick={close} className="btn-primary w-full">
                      <LayoutDashboard size={16} /> {t.header.openDashboard}
                    </Link>
                    <Link to="/" onClick={close} className="btn-secondary w-full">
                      Back to site
                    </Link>
                  </>
                ) : (
                  <Link to="/login" onClick={close} className="btn-primary w-full">
                    {t.nav.signIn}
                  </Link>
                )}
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
