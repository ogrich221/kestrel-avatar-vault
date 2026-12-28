import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  Building2,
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
  company: string;
  entityType: string;
  taxId: string;
  country: string;
  monthlyVolume: string;
  plan: string;
  address: string;
  submittedAt: string;
}

const STORAGE_KEY = "kestrel-vault-pending-application";

export function loadPendingApplication(): PendingApplication | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PendingApplication;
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
          <path
            d="M11 19.5L16 11L21 19.5H17.6L16 16.3L14.4 19.5H11Z"
            fill="currentColor"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-base font-extrabold tracking-[0.22em] text-hero-foreground">KESTREL</span>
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
      clientX < rect.left ||
      clientX > rect.right ||
      clientY < rect.top ||
      clientY > rect.bottom
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      firstInvalid?.focus();
      return;
    }

    const data = new FormData(form);
    const referenceNumber = Math.floor(1000 + Math.random() * 9000);
    const application: PendingApplication = {
      referenceId: `KV-2026-${referenceNumber}`,
      fullName: String(data.get("fullName") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      role: String(data.get("role") ?? "").trim(),
      company: String(data.get("company") ?? "").trim(),
      entityType: String(data.get("entityType") ?? "").trim(),
      taxId: String(data.get("taxId") ?? "").trim(),
      country: String(data.get("country") ?? "").trim(),
      monthlyVolume: String(data.get("monthlyVolume") ?? "").trim(),
      plan: String(data.get("plan") ?? "Studio").trim(),
      address: String(data.get("address") ?? "").trim(),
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
              {pendingApplication ? "Account Verification Status" : "Business Account Application"}
            </p>
            <h1 id={titleId} className="mt-1.5 text-2xl font-extrabold tracking-[-0.025em] sm:text-3xl">
              {pendingApplication ? "Awaiting Admin Approval" : "Open your Kestrel Vault account"}
            </h1>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sun/35 bg-sun/15 px-3 py-1 text-xs font-bold text-sun">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            {pendingApplication ? "Pending Review" : "256-bit Encrypted KYC"}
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
                  Your application is under administrator review
                </p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  Thank you, <span className="font-semibold text-foreground">{pendingApplication.fullName}</span>. An
                  administrator is verifying your personal and business credentials for{" "}
                  <span className="font-semibold text-foreground">{pendingApplication.company}</span>. Access to your
                  user profile will unlock automatically upon approval.
                </p>
                <p className="mt-2.5 text-xs font-bold uppercase tracking-[0.14em] text-primary">
                  Reference ID: {pendingApplication.referenceId} · Submitted {pendingApplication.submittedAt}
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
                  <p className="text-sm font-bold">1. Application &amp; KYC details submitted</p>
                  <p className="text-xs text-muted-foreground">Personal, contact, and entity records received.</p>
                </div>
              </li>
              <li className="flex items-center gap-3.5 rounded-2xl border border-primary/40 bg-primary/5 p-4">
                <Clock className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold">2. Administrator verification in progress</p>
                  <p className="text-xs text-muted-foreground">
                    Compliance &amp; admin sign-off required before profile activation.
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-3.5 rounded-2xl border border-border bg-muted/40 p-4 opacity-75">
                <Lock className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold">3. User profile &amp; treasury dashboard locked</p>
                  <p className="text-xs text-muted-foreground">Unlocks immediately once an admin approves your request.</p>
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
                <dt className="text-xs text-muted-foreground">Business &amp; Entity</dt>
                <dd className="font-semibold">
                  {pendingApplication.company} ({pendingApplication.entityType})
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Selected Plan &amp; Tax ID</dt>
                <dd className="font-semibold">
                  {pendingApplication.plan} · {pendingApplication.taxId}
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
              Withdraw &amp; edit application
            </button>
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-full bg-muted px-6 py-3 text-sm font-bold text-muted-foreground"
            >
              <Lock className="h-4 w-4" aria-hidden="true" />
              User Profile (Waiting for Admin Approval)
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
                  Full legal name <span className="text-primary" aria-hidden="true">*</span>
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
                <p id="kv-full-name-error" className="kv-error-msg mt-1.5 hidden items-center gap-1.5 text-xs font-semibold text-destructive">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Please enter your full legal name as it appears on government ID.
                </p>
              </div>

              <div className="kv-field">
                <label htmlFor="kv-email" className="block text-sm font-bold">
                  Work email address <span className="text-primary" aria-hidden="true">*</span>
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
                <p id="kv-email-error" className="kv-error-msg mt-1.5 hidden items-center gap-1.5 text-xs font-semibold text-destructive">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Enter a valid work email address (e.g., name@company.com).
                </p>
              </div>

              <div className="kv-field">
                <label htmlFor="kv-phone" className="block text-sm font-bold">
                  Direct phone number <span className="text-primary" aria-hidden="true">*</span>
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
                <p id="kv-phone-error" className="kv-error-msg mt-1.5 hidden items-center gap-1.5 text-xs font-semibold text-destructive">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Please provide a reachable phone number for verification.
                </p>
              </div>

              <div className="kv-field sm:col-span-2">
                <label htmlFor="kv-role" className="block text-sm font-bold">
                  Role / Title <span className="text-primary" aria-hidden="true">*</span>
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
              <Building2 className="h-4 w-4" aria-hidden="true" />
              Business &amp; compliance requirements
            </legend>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="kv-field sm:col-span-2">
                <label htmlFor="kv-company" className="block text-sm font-bold">
                  Registered business name <span className="text-primary" aria-hidden="true">*</span>
                </label>
                <input
                  id="kv-company"
                  name="company"
                  type="text"
                  required
                  autoComplete="organization"
                  enterKeyHint="next"
                  placeholder="Northwind Studio LLC"
                  className={inputClass}
                />
              </div>

              <div className="kv-field">
                <label htmlFor="kv-entity" className="block text-sm font-bold">
                  Legal entity type <span className="text-primary" aria-hidden="true">*</span>
                </label>
                <select id="kv-entity" name="entityType" required defaultValue="LLC / Private Limited" className={inputClass}>
                  <option value="Sole Proprietorship / Freelancer">Sole Proprietorship / Freelancer</option>
                  <option value="LLC / Private Limited">LLC / Private Limited</option>
                  <option value="Corporation (C-Corp / S-Corp)">Corporation (C-Corp / S-Corp)</option>
                  <option value="Partnership">Partnership</option>
                  <option value="Non-Profit Organization">Non-Profit Organization</option>
                </select>
              </div>

              <div className="kv-field">
                <label htmlFor="kv-tax-id" className="block text-sm font-bold">
                  Tax ID / EIN / Registration No. <span className="text-primary" aria-hidden="true">*</span>
                </label>
                <input
                  id="kv-tax-id"
                  name="taxId"
                  type="text"
                  required
                  autoCapitalize="characters"
                  spellCheck={false}
                  enterKeyHint="next"
                  placeholder="XX-XXXXXXX"
                  className={inputClass}
                />
              </div>

              <div className="kv-field">
                <label htmlFor="kv-country" className="block text-sm font-bold">
                  Country of incorporation <span className="text-primary" aria-hidden="true">*</span>
                </label>
                <input
                  id="kv-country"
                  name="country"
                  type="text"
                  required
                  autoComplete="country-name"
                  enterKeyHint="next"
                  placeholder="United States"
                  className={inputClass}
                />
              </div>

              <div className="kv-field">
                <label htmlFor="kv-volume" className="block text-sm font-bold">
                  Expected monthly volume <span className="text-primary" aria-hidden="true">*</span>
                </label>
                <select id="kv-volume" name="monthlyVolume" required defaultValue="$25,000 – $100,000" className={inputClass}>
                  <option value="Under $25,000">Under $25,000</option>
                  <option value="$25,000 – $100,000">$25,000 – $100,000</option>
                  <option value="$100,000 – $500,000">$100,000 – $500,000</option>
                  <option value="$500,000+">$500,000+</option>
                </select>
              </div>

              <div className="kv-field sm:col-span-2">
                <label htmlFor="kv-plan" className="block text-sm font-bold">
                  Requested account plan <span className="text-primary" aria-hidden="true">*</span>
                </label>
                <select id="kv-plan" name="plan" required defaultValue="Studio" className={inputClass}>
                  <option value="Solo">Solo — Independent founders &amp; sole traders</option>
                  <option value="Studio">Studio — Growing teams &amp; multi-user approvals</option>
                  <option value="Company">Company — Multi-entity global treasury</option>
                </select>
              </div>

              <div className="kv-field sm:col-span-2">
                <label htmlFor="kv-address" className="block text-sm font-bold">
                  Registered business address <span className="text-primary" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="kv-address"
                  name="address"
                  rows={2}
                  required
                  autoComplete="street-address"
                  enterKeyHint="next"
                  placeholder="Street address, suite, city, state/region, postal code"
                  className={inputClass}
                />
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
                  Create password <span className="text-primary" aria-hidden="true">*</span>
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
              <p id="kv-password-rules" className="kv-rules-list mt-1 text-xs text-muted-foreground">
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
                className={inputClass}
              />
              <p id="kv-password-error" className="kv-error-msg mt-1.5 hidden items-center gap-1.5 text-xs font-semibold text-destructive">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Password must be at least 8 characters and include uppercase, lowercase, a number, and a symbol.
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
                I certify that I am an authorized representative of this business, the information submitted is accurate,
                and I understand that profile access requires administrator verification and approval.
              </label>
            </div>
          </fieldset>

          <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">
              Applications are typically reviewed within 1–2 business days.
            </p>
            <button
              type="submit"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-extrabold text-primary-foreground shadow-lg transition-transform hover:-translate-y-0.5"
            >
              Create account &amp; submit for approval
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
}
