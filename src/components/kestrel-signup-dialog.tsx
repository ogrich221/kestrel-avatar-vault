import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { MAX_SALARY, MIN_SALARY, normalizeSalary, passwordsMatch } from "../lib/signup-validation";
import {
  AlertCircle,
  Globe2,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Lock,
  ShieldCheck,
  UserCheck,
  X,
} from "lucide-react";

export interface PendingApplication {
  referenceId: string;
  fullName: string;
  email: string;
  phone: string;
  role: string;
  country: string;
  salaryRange: number;
  currency: string;
  submittedAt: string;
}

const STORAGE_KEY = "kestrel-vault-pending-application";

const countryOptions = [
  "United States",
  "Mexico",
  "Brazil",
  "France",
  "Germany",
  "Italy",
  "Netherlands",
  "Japan",
  "South Korea",
  "India",
];

const currencyOptions = [
  { code: "USD", label: "US dollar" },
  { code: "EUR", label: "Euro" },
  { code: "GBP", label: "British pound" },
  { code: "BRL", label: "Brazilian real" },
  { code: "MXN", label: "Mexican peso" },
  { code: "JPY", label: "Japanese yen" },
  { code: "KRW", label: "South Korean won" },
  { code: "INR", label: "Indian rupee" },
];

function formatSalary(value: number, currency: string) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

export function loadPendingApplication(): PendingApplication | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PendingApplication>;
    if (typeof parsed.fullName !== "string" || typeof parsed.email !== "string") return null;
    return {
      referenceId: parsed.referenceId ?? "KV-DEMO-2026",
      fullName: parsed.fullName,
      email: parsed.email,
      phone: parsed.phone ?? "",
      role: parsed.role ?? "Demo applicant",
      country: parsed.country ?? "Not provided",
      salaryRange: parsed.salaryRange ?? MIN_SALARY,
      currency: parsed.currency ?? "USD",
      submittedAt: parsed.submittedAt ?? "Previously",
    };
  } catch {
    return null;
  }
}

function KestrelLogoMark() {
  return (
    <div className="inline-flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-hero-foreground/10 ring-1 ring-hero-foreground/20">
        <svg
          width="26"
          height="26"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className="text-sun"
        >
          <path
            d="M16 3L27 8.2V16.4C27 22.8 22.3 27.9 16 29.5C9.7 27.9 5 22.8 5 16.4V8.2L16 3Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M11 19.5L16 11L21 19.5H17.6L16 16.3L14.4 19.5H11Z" fill="currentColor" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-base font-extrabold tracking-[0.22em] text-hero-foreground">
          KESTREL
        </span>
        <span className="mt-1 text-[0.65rem] font-semibold tracking-[0.42em] text-sun">VAULT</span>
      </div>
    </div>
  );
}

interface SignUpDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pendingApplication: PendingApplication | null;
  onApplicationChange: (app: PendingApplication | null) => void;
}

export function SignUpDialog({
  open,
  onOpenChange,
  pendingApplication,
  onApplicationChange,
}: SignUpDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef(false);
  const titleId = useId();
  const [showPassword, setShowPassword] = useState(false);
  const [salaryRange, setSalaryRange] = useState(500000);
  const [currency, setCurrency] = useState("USD");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  function handleDialogClose() {
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.returnValue = "";
    }
    onOpenChange(false);
  }

  function isOutsideDialog(clientX: number, clientY: number) {
    const dialog = dialogRef.current;
    if (!dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return (
      clientX < rect.left || clientX > rect.right || clientY < rect.top || clientY > rect.bottom
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const password = String(data.get("password") ?? "");
    const confirmPassword = String(data.get("confirmPassword") ?? "");
    const confirmation = form.elements.namedItem("confirmPassword");
    if (confirmation instanceof HTMLInputElement) {
      confirmation.setCustomValidity(
        passwordsMatch(password, confirmPassword) ? "" : "Passwords do not match.",
      );
    }
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      firstInvalid?.focus();
      return;
    }

    const salary = Number(data.get("salaryRange"));
    const referenceNumber = Math.floor(1000 + Math.random() * 9000);
    const application: PendingApplication = {
      referenceId: `KV-2026-${referenceNumber}`,
      fullName: String(data.get("fullName") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      role: String(data.get("role") ?? "").trim(),
      country: String(data.get("country") ?? "").trim(),
      salaryRange: normalizeSalary(salary),
      currency: String(data.get("currency") ?? "USD"),
      submittedAt: new Date().toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      }),
    };

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(application));
    onApplicationChange(application);
  }

  function handleResetApplication() {
    window.localStorage.removeItem(STORAGE_KEY);
    setSalaryRange(500000);
    setCurrency("USD");
    onApplicationChange(null);
  }

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-base text-foreground shadow-xs transition-colors placeholder:text-muted-foreground/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
      onClose={handleDialogClose}
      onPointerDown={(e) => {
        if (!("closedBy" in HTMLDialogElement.prototype)) {
          pressedOutsideRef.current = isOutsideDialog(e.clientX, e.clientY);
        }
      }}
      onPointerUp={(e) => {
        if (
          !("closedBy" in HTMLDialogElement.prototype) &&
          pressedOutsideRef.current &&
          isOutsideDialog(e.clientX, e.clientY)
        ) {
          dialogRef.current?.close();
        }
        pressedOutsideRef.current = false;
      }}
      className="m-auto max-h-[90dvh] w-[min(94vw,46rem)] overflow-y-auto rounded-3xl border border-border bg-card p-0 text-card-foreground shadow-2xl"
    >
      <div className="bg-hero px-6 py-6 text-hero-foreground sm:px-8 sm:py-7">
        <div className="flex items-start justify-between gap-4">
          <KestrelLogoMark />
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close sign-up dialog"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hero-foreground/20 text-hero-foreground/80 transition-colors hover:bg-hero-foreground/10 hover:text-hero-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sun"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-sun">
              {pendingApplication ? "Account Verification Status" : "Demo Profile Application"}
            </p>
            <h1
              id={titleId}
              className="mt-1.5 text-2xl font-extrabold tracking-[-0.025em] sm:text-3xl"
            >
              {pendingApplication
                ? "Awaiting Admin Approval"
                : "Create your Kestrel Vault demo profile"}
            </h1>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sun/35 bg-sun/15 px-3 py-1 text-xs font-bold text-sun">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            {pendingApplication ? "Pending Review" : "Fictional demo only"}
          </span>
        </div>
      </div>

      {pendingApplication ? (
        <div className="space-y-6 p-6 sm:p-8" role="status" aria-live="polite">
          <div className="rounded-2xl border border-sun/30 bg-sun/10 p-5">
            <div className="flex items-start gap-3.5">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="text-sm font-extrabold text-foreground">
                  Your demo application is under administrator review
                </p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  Thank you,{" "}
                  <span className="font-semibold text-foreground">
                    {pendingApplication.fullName}
                  </span>
                  . This fictional profile is queued for demo administrator review. No real account
                  or banking access is created.
                </p>
                <p className="mt-2.5 text-xs font-bold uppercase tracking-[0.14em] text-primary">
                  Reference ID: {pendingApplication.referenceId} · Submitted{" "}
                  {pendingApplication.submittedAt}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-muted-foreground">
              Approval progress
            </p>
            <ol className="space-y-3">
              <li className="flex items-center gap-3.5 rounded-2xl border border-border bg-secondary/40 p-4">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-sage" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold">1. Demo profile details submitted</p>
                  <p className="text-xs text-muted-foreground">
                    Personal, contact, and preference records received.
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-3.5 rounded-2xl border border-primary/40 bg-primary/5 p-4">
                <Clock className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold">2. Demo administrator review in progress</p>
                  <p className="text-xs text-muted-foreground">
                    Sample review state only — no real account is created.
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-3.5 rounded-2xl border border-border bg-muted/40 p-4 opacity-75">
                <Lock className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold">3. Demo profile access locked</p>
                  <p className="text-xs text-muted-foreground">
                    This concept does not create real banking access.
                  </p>
                </div>
              </li>
            </ol>
          </div>

          <div className="rounded-2xl border border-border bg-secondary/30 p-5">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-muted-foreground">
              Submitted summary
            </p>
            <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-muted-foreground">Applicant</dt>
                <dd className="font-semibold">
                  {pendingApplication.fullName} ({pendingApplication.role})
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Contact</dt>
                <dd className="font-semibold">
                  {pendingApplication.email} · {pendingApplication.phone}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Country</dt>
                <dd className="font-semibold">{pendingApplication.country}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Salary range</dt>
                <dd className="font-semibold">
                  {formatSalary(pendingApplication.salaryRange, pendingApplication.currency)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={handleResetApplication}
              className="rounded-full border border-border px-5 py-2.5 text-sm font-bold text-foreground transition-colors hover:bg-secondary"
            >
              Edit demo application
            </button>
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-full bg-muted px-6 py-3 text-sm font-bold text-muted-foreground"
            >
              <Lock className="h-4 w-4" aria-hidden="true" />
              Demo Profile (Review Pending)
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-7 p-6 sm:p-8">
          <fieldset className="space-y-4">
            <legend className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.16em] text-primary">
              <UserCheck className="h-4 w-4" aria-hidden="true" />
              Personal &amp; contact details
            </legend>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="kv-field sm:col-span-2">
                <label htmlFor="kv-full-name" className="block text-sm font-bold">
                  Full legal name{" "}
                  <span className="text-primary" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  id="kv-full-name"
                  name="fullName"
                  type="text"
                  autoFocus
                  required
                  autoComplete="name"
                  enterKeyHint="next"
                  pattern="[\p{L}\p{M}\.\-' ]+"
                  placeholder="Jordan Alvarez"
                  data-error="kv-full-name-error"
                  className={inputClass}
                />
                <p
                  id="kv-full-name-error"
                  className="kv-error-msg mt-1.5 hidden items-center gap-1.5 text-xs font-semibold text-destructive"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Please enter your full legal name as it appears on government ID.
                </p>
              </div>

              <div className="kv-field">
                <label htmlFor="kv-email" className="block text-sm font-bold">
                  Work email address{" "}
                  <span className="text-primary" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  id="kv-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="username"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  enterKeyHint="next"
                  placeholder="jordan@company.com"
                  data-error="kv-email-error"
                  className={inputClass}
                />
                <p
                  id="kv-email-error"
                  className="kv-error-msg mt-1.5 hidden items-center gap-1.5 text-xs font-semibold text-destructive"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Enter a valid work email address (e.g., name@company.com).
                </p>
              </div>

              <div className="kv-field">
                <label htmlFor="kv-phone" className="block text-sm font-bold">
                  Direct phone number{" "}
                  <span className="text-primary" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  id="kv-phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  enterKeyHint="next"
                  placeholder="+1 (555) 234-5678"
                  data-error="kv-phone-error"
                  className={inputClass}
                />
                <p
                  id="kv-phone-error"
                  className="kv-error-msg mt-1.5 hidden items-center gap-1.5 text-xs font-semibold text-destructive"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Please provide a reachable phone number for verification.
                </p>
              </div>

              <div className="kv-field sm:col-span-2">
                <label htmlFor="kv-role" className="block text-sm font-bold">
                  Role / Title{" "}
                  <span className="text-primary" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  id="kv-role"
                  name="role"
                  type="text"
                  required
                  autoComplete="organization-title"
                  enterKeyHint="next"
                  placeholder="Founder, CFO, or Authorized Signer"
                  className={inputClass}
                />
              </div>
            </div>
          </fieldset>

          <fieldset className="space-y-4 border-t border-border pt-6">
            <legend className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.16em] text-primary">
              <Globe2 className="h-4 w-4" aria-hidden="true" />
              Profile preferences
            </legend>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="kv-field">
                <label htmlFor="kv-country" className="block text-sm font-bold">
                  Country{" "}
                  <span className="text-primary" aria-hidden="true">
                    *
                  </span>
                </label>
                <select
                  id="kv-country"
                  name="country"
                  required
                  defaultValue=""
                  autoComplete="country-name"
                  className={inputClass}
                >
                  <option value="" disabled>
                    Select your country
                  </option>
                  {countryOptions.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              </div>

              <div className="kv-field">
                <label htmlFor="kv-currency" className="block text-sm font-bold">
                  Currency{" "}
                  <span className="text-primary" aria-hidden="true">
                    *
                  </span>
                </label>
                <select
                  id="kv-currency"
                  name="currency"
                  required
                  value={currency}
                  onChange={(event) => setCurrency(event.target.value)}
                  className={inputClass}
                >
                  {currencyOptions.map((option) => (
                    <option key={option.code} value={option.code}>
                      {option.code} · {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="kv-field sm:col-span-2">
                <div className="flex items-center justify-between gap-3">
                  <label htmlFor="kv-salary-range" className="block text-sm font-bold">
                    Annual salary range
                  </label>
                  <output aria-live="polite" className="text-sm font-extrabold text-primary">
                    {formatSalary(salaryRange, currency)}
                  </output>
                </div>
                <input
                  id="kv-salary-range"
                  name="salaryRange"
                  type="range"
                  min={MIN_SALARY}
                  max={MAX_SALARY}
                  step={50000}
                  value={salaryRange}
                  onChange={(event) => setSalaryRange(Number(event.target.value))}
                  className="mt-5 w-full accent-primary"
                />
                <div className="mt-2 flex justify-between gap-3 text-xs font-semibold text-muted-foreground">
                  <span>{formatSalary(MIN_SALARY, currency)}</span>
                  <span>{formatSalary(MAX_SALARY, currency)}</span>
                </div>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">
                  Choose an illustrative annual salary from 250,000 to 1,000,000 in your selected
                  currency.
                </p>
              </div>
            </div>
          </fieldset>

          <fieldset className="space-y-4 border-t border-border pt-6">
            <legend className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.16em] text-primary">
              <Lock className="h-4 w-4" aria-hidden="true" />
              Account security &amp; authorization
            </legend>

            <div className="kv-field">
              <div className="flex items-center justify-between gap-3">
                <label htmlFor="kv-password" className="block text-sm font-bold">
                  Create password{" "}
                  <span className="text-primary" aria-hidden="true">
                    *
                  </span>
                </label>
                <button
                  type="button"
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                >
                  {showPassword ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                      Hide password
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      Show password
                    </>
                  )}
                </button>
              </div>
              <p
                id="kv-password-rules"
                className="kv-rules-list mt-1 text-xs text-muted-foreground"
              >
                Minimum 8 characters with uppercase, lowercase, number, and symbol.
              </p>
              <input
                id="kv-password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                minLength={8}
                pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{8,}"
                autoComplete="new-password"
                enterKeyHint="done"
                aria-describedby="kv-password-rules"
                data-error="kv-password-error"
                onChange={(event) => {
                  const confirmation =
                    event.currentTarget.form?.elements.namedItem("confirmPassword");
                  if (confirmation instanceof HTMLInputElement) confirmation.setCustomValidity("");
                }}
                className={inputClass}
              />
              <p
                id="kv-password-error"
                className="kv-error-msg mt-1.5 hidden items-center gap-1.5 text-xs font-semibold text-destructive"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Password must be at least 8 characters and include uppercase, lowercase, a number,
                and a symbol.
              </p>
            </div>

            <div className="kv-field">
              <label htmlFor="kv-confirm-password" className="block text-sm font-bold">
                Confirm password{" "}
                <span className="text-primary" aria-hidden="true">
                  *
                </span>
              </label>
              <input
                id="kv-confirm-password"
                name="confirmPassword"
                type={showPassword ? "text" : "password"}
                required
                minLength={8}
                autoComplete="new-password"
                enterKeyHint="done"
                aria-describedby="kv-confirm-password-error"
                data-error="kv-confirm-password-error"
                onChange={(event) => event.currentTarget.setCustomValidity("")}
                className={inputClass}
              />
              <p
                id="kv-confirm-password-error"
                className="kv-error-msg mt-1.5 hidden items-center gap-1.5 text-xs font-semibold text-destructive"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Passwords must match.
              </p>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-border bg-secondary/40 p-4">
              <input
                id="kv-consent"
                name="consent"
                type="checkbox"
                required
                className="mt-1 h-4 w-4 shrink-0 accent-primary"
              />
              <label htmlFor="kv-consent" className="text-xs leading-5 text-muted-foreground">
                I understand this is a fictional demo application and that no real bank account or
                financial service is created.
              </label>
            </div>
          </fieldset>

          <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">
              Demo only · No real account or banking access is created.
            </p>
            <button
              type="submit"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-extrabold text-primary-foreground shadow-lg transition-transform hover:-translate-y-0.5"
            >
              Submit demo application
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
}
