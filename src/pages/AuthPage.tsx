import { forwardRef, lazy, Suspense, useEffect, useState } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LocateFixed,
  LogIn,
  Lock,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Store,
  User,
  UserPlus,
} from "lucide-react";
import {
  loginSchema,
  normalizePhoneDigits,
  registerSchema,
  type LoginValues,
  type RegisterValues,
} from "../schemas/authSchemas";
// Leaflet is heavy — load it only when the register form's map is rendered
const LocationPicker = lazy(() => import("../components/LocationPicker"));
import Logo from "../components/Logo";

type Mode = "signin" | "register";

const inputClass =
  "h-11 w-full rounded-lg border border-border-strong bg-surface pl-10 pr-3 text-foreground " +
  "outline-none transition placeholder:text-subtle focus:border-ring focus:shadow-focus";

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  icon: ReactNode;
  trailing?: ReactNode;
  error?: string;
};

const Field = forwardRef<HTMLInputElement, FieldProps>(function Field(
  { label, icon, trailing, error, className, ...input },
  ref,
) {
  const errorId = input.id ? `${input.id}-error` : undefined;
  return (
    <div className={`space-y-1.5 ${className ?? ""}`}>
      <label htmlFor={input.id} className="flex items-center gap-1 text-sm font-semibold">
        {label}
        {input.required && <span className="text-danger">*</span>}
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute left-3 top-3 text-muted">{icon}</span>
        <input
          {...input}
          ref={ref}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={`${inputClass} ${trailing ? "pr-10" : ""} ${error ? "border-danger!" : ""}`}
        />
        {trailing && <span className="absolute right-3 top-3 text-muted">{trailing}</span>}
      </div>
      {error && (
        <p id={errorId} role="alert" className="text-xs font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
});

type PasswordFieldProps = Omit<FieldProps, "icon" | "trailing" | "type"> & {
  show: boolean;
  onToggle: () => void;
};

const PasswordField = forwardRef<HTMLInputElement, PasswordFieldProps>(function PasswordField(
  { label, show, onToggle, ...input },
  ref,
) {
  return (
    <Field
      {...input}
      ref={ref}
      label={label}
      type={show ? "text" : "password"}
      icon={<Lock size={18} />}
      trailing={
        <button
          type="button"
          onClick={onToggle}
          aria-label={show ? "Hide password" : "Show password"}
          className="hover:text-foreground"
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      }
    />
  );
});

export default function AuthPage() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { role, signIn, register } = useAuth();
  const { showToast } = useToast();
  const mode: Mode = pathname === "/register" ? "register" : "signin";
  const [showPassword, setShowPassword] = useState(false);
  const [locating, setLocating] = useState(false);
  const [geoError, setGeoError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loginForm = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    mode: "onTouched",
    defaultValues: { email: "", password: "" },
  });

  const registerForm = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    mode: "onTouched",
    defaultValues: {
      pharmacyName: "",
      pharmacistName: "",
      email: "",
      phone: "",
      password: "",
      location: "",
      latitude: "",
      longitude: "",
    },
  });

  const loginErrors = loginForm.formState.errors;
  const regErrors = registerForm.formState.errors;

  // The map picker and the lat/lng inputs share the same form values
  const latitude = registerForm.watch("latitude");
  const longitude = registerForm.watch("longitude");

  const handleUseCurrentLocation = () => {
    setGeoError("");

    if (!("geolocation" in navigator)) {
      setGeoError("Geolocation is not supported by your browser.");
      return;
    }

    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const latStr = pos.coords.latitude.toFixed(6);
        const lngStr = pos.coords.longitude.toFixed(6);
        const opts = { shouldValidate: true, shouldDirty: true } as const;

        registerForm.setValue("latitude", latStr, opts);
        registerForm.setValue("longitude", lngStr, opts);
        setLocating(false);
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          setGeoError("Location permission denied. Pick a point on the map or enter coordinates manually.");
        } else {
          setGeoError("Unable to retrieve your current location. Try again or pick on the map.");
        }
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

  // Signed-in users have no business on the auth page
  useEffect(() => {
    if (role) navigate(role === "admin" ? "/admin" : "/dashboard", { replace: true });
  }, [role, navigate]);

  const handleSignin = async (values: LoginValues) => {
    setIsSubmitting(true);
    try {
      const ok = await signIn(values.email, values.password);
      if (!ok) {
        loginForm.setError("email", { message: "Invalid email or password." });
        showToast("Invalid email or password", "error");
        return;
      }
      showToast("Signed in successfully", "success");
      const savedRole = localStorage.getItem("sanad-role");
      if (savedRole === "admin") {
        navigate("/admin", { replace: true });
      } else {
        navigate("/dashboard", { replace: true });
      }
    } catch {
      showToast("An error occurred during sign in", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRegister = async (values: RegisterValues) => {
    setIsSubmitting(true);
    try {
      const result = await register(
        {
          pharmacyName: values.pharmacyName,
          pharmacistName: values.pharmacistName,
          email: values.email,
          phone: values.phone,
          location: values.location,
          latitude: parseFloat(values.latitude),
          longitude: parseFloat(values.longitude),
        },
        values.password,
      );
      if (result === "ok") {
        showToast("Registration successful", "success");
      } else if (result === "duplicate") {
        showToast("Email already registered", "error");
        registerForm.setError("email", { message: "An account already exists for this email. Sign in instead." });
      } else {
        showToast("Registration failed", "error");
        registerForm.setError("email", { message: "Registration failed. Please try again." });
      }
    } catch {
      showToast("An error occurred during registration", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const tabClass = (active: boolean) =>
    "flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold transition " +
    (active ? "bg-surface text-primary shadow-sm" : "text-muted hover:text-foreground");

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-10">
      {/* Ambient background: brand color washes + faint pharmacy motif pattern */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-[30rem] w-[30rem] rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-32 -right-24 h-[32rem] w-[32rem] rounded-full bg-secondary/15 blur-3xl" />
        <div className="absolute left-[62%] top-[12%] h-64 w-64 -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />

        <svg
          className="absolute inset-0 h-full w-full text-primary opacity-[0.06]"
          style={{
            maskImage:
              "radial-gradient(ellipse 70% 65% at 50% 42%, transparent 40%, black 88%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 65% at 50% 42%, transparent 40%, black 88%)",
          }}
        >
          <defs>
            <pattern id="sanad-motif" width="120" height="120" patternUnits="userSpaceOnUse">
              <g fill="currentColor">
                <rect x="22" y="10" width="9" height="34" rx="4.5" />
                <rect x="12.5" y="19.5" width="28" height="9" rx="4.5" />
              </g>
              <g
                transform="translate(88 90) rotate(-45)"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
              >
                <rect x="-15" y="-7.5" width="30" height="15" rx="7.5" />
                <line x1="0" y1="-7.5" x2="0" y2="7.5" />
              </g>
              <circle cx="100" cy="24" r="3.5" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#sanad-motif)" />
        </svg>
      </div>

      <div
        className={`relative w-full animate-fade-up overflow-hidden rounded-2xl bg-surface shadow-lg ${
          mode === "register" ? "max-w-5xl" : "max-w-md"
        }`}
      >
        <div className="h-1.5 w-full bg-primary" />

        <div className="space-y-6 p-6 md:p-8">
          {/* Header */}
          <div className="flex flex-col items-center space-y-2 text-center">
            {/* Replace the icon with your logo: <img src={logo} className="h-12 w-12 rounded-lg object-contain" /> */}
            <Logo showBadge={false} />
            <div className="flex items-center justify-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight">Sanad</h1>
              <span className="font-display text-lg font-bold text-primary">| سند</span>
            </div>
            <p className="text-sm text-muted">Rural Pharmacy Network Portal</p>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 rounded-lg bg-primary-soft p-1">
            <button type="button" className={tabClass(mode === "signin")} onClick={() => navigate("/login")}>
              <LogIn size={16} /> Sign In
            </button>
            <button type="button" className={tabClass(mode === "register")} onClick={() => navigate("/register")}>
              <UserPlus size={16} /> Register Pharmacy
            </button>
          </div>

          {/* Sign in */}
          {mode === "signin" && (
            <form className="space-y-4" noValidate onSubmit={loginForm.handleSubmit(handleSignin)}>
              <Field
                id="signin-email"
                label="Email"
                type="email"
                required
                icon={<Mail size={18} />}
                placeholder="email@example.com"
                autoComplete="email"
                error={loginErrors.email?.message}
                {...loginForm.register("email")}
              />
              <PasswordField
                id="signin-password"
                label="Password"
                required
                placeholder="••••••••••••"
                show={showPassword}
                onToggle={() => setShowPassword((s) => !s)}
                autoComplete="current-password"
                error={loginErrors.password?.message}
                {...loginForm.register("password")}
              />
              <button
                type="submit"
                className="btn-primary h-11 w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <LoadingSpinner size={16} /> Signing in...
                  </>
                ) : (
                  <>
                    Sign In <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>
          )}

          {/* Register: left = form, right = map */}
          {mode === "register" && (
            <form
              className="grid gap-6 lg:grid-cols-2"
              noValidate
              onSubmit={registerForm.handleSubmit(handleRegister)}
            >
              {/* Left column */}
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    id="reg-pharmacy"
                    label="Pharmacy Name"
                    required
                    icon={<Store size={18} />}
                    placeholder="Al-Karamah Pharmacy"
                    error={regErrors.pharmacyName?.message}
                    {...registerForm.register("pharmacyName")}
                  />
                  <Field
                    id="reg-pharmacist"
                    label="Pharmacist Name"
                    required
                    icon={<User size={18} />}
                    placeholder="Dr. Laila Haddad"
                    error={regErrors.pharmacistName?.message}
                    {...registerForm.register("pharmacistName")}
                  />
                </div>
                <Field
                    id="reg-email"
                    label="Pharmacist Email"
                    type="email"
                    required
                    icon={<Mail size={18} />}
                    placeholder="pharmacist@sanad.health"
                    error={regErrors.email?.message}
                    {...registerForm.register("email")}
                  />
                <Field
                    id="reg-phone"
                    label="Phone Number"
                    type="tel"
                    inputMode="tel"
                    required
                    icon={<Phone size={18} />}
                    placeholder="09XXXXXXXX"
                    autoComplete="tel"
                    error={regErrors.phone?.message}
                    {...registerForm.register("phone", {
                      onChange: (e) => {
                        e.target.value = normalizePhoneDigits(e.target.value);
                      },
                    })}
                  />
                <PasswordField
                  id="reg-password"
                  label="Password"
                  required
                  minLength={8}
                  placeholder="At least 8 characters"
                  autoComplete="new-password"
                  show={showPassword}
                  onToggle={() => setShowPassword((s) => !s)}
                  error={regErrors.password?.message}
                  {...registerForm.register("password")}
                />
                <Field
                  id="reg-location"
                  label="Pharmacist Location"
                  required
                  icon={<MapPin size={18} />}
                  placeholder="City / Village / Street"
                  error={regErrors.location?.message}
                  {...registerForm.register("location")}
                />
              </div>

              {/* Right column: map + coordinates */}
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold">Map Coordinates</span>
                  <button
                    type="button"
                    onClick={handleUseCurrentLocation}
                    disabled={locating}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-3 py-1.5 text-xs font-semibold text-foreground transition hover:border-ring disabled:opacity-60"
                  >
                    <LocateFixed size={14} />
                    {locating ? "Detecting location..." : "Use Current Location"}
                  </button>
                </div>
                {geoError && (
                  <p role="alert" className="text-xs font-medium text-danger">
                    {geoError}
                  </p>
                )}
                <div className="min-h-0 flex-1">
                  <Suspense
                    fallback={
                      <div className="min-h-72 w-full flex-1 animate-pulse rounded-xl border border-border-strong bg-surface-secondary/60" />
                    }
                  >
                    <LocationPicker
                      lat={latitude}
                      lng={longitude}
                      onChange={(lat, lng) => {
                        setGeoError("");
                        const opts = { shouldValidate: true, shouldDirty: true } as const;
                        registerForm.setValue("latitude", lat, opts);
                        registerForm.setValue("longitude", lng, opts);
                      }}
                    />
                  </Suspense>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    id="reg-lat"
                    label="Latitude"
                    type="number"
                    step="any"
                    min={-90}
                    max={90}
                    required
                    icon={<Navigation size={18} />}
                    placeholder="35.531700"
                    error={regErrors.latitude?.message}
                    {...registerForm.register("latitude")}
                  />
                  <Field
                    id="reg-lng"
                    label="Longitude"
                    type="number"
                    step="any"
                    min={-180}
                    max={180}
                    required
                    icon={<Navigation size={18} className="rotate-90" />}
                    placeholder="35.791500"
                    error={regErrors.longitude?.message}
                    {...registerForm.register("longitude")}
                  />
                </div>
              </div>

              {/* Submit spans both columns */}
              <div className="lg:col-span-2">
                <button type="submit" className="btn-primary h-11 w-full" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <LoadingSpinner size={16} /> Creating account...
                    </>
                  ) : (
                    <>
                      Register Pharmacy <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

        </div>
      </div>
    </div>
  );
}