import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock3,
  CreditCard,
  LayoutDashboard,
  LockKeyhole,
  LogOut,
  Menu,
  Moon,
  RotateCcw,
  Search,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  Sun,
  UserRound,
  Users,
  WalletCards,
  X,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  createDemoActivity,
  createDemoUsers,
  demoFeatureLabels,
  demoFeatures,
  demoStatusLabels,
  filterDemoUsers,
  updateDemoUserFeature,
  updateDemoUserStatus,
  type DemoActivity,
  type DemoFeature,
  type DemoStatusFilter,
  type DemoUser,
  type DemoUserStatus,
} from "../lib/demo-admin";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Input } from "./ui/input";
import { Switch } from "./ui/switch";

type AdminView = "overview" | "users" | "access" | "activity";
type Theme = "light" | "dark";

const viewLabels: Record<AdminView, string> = {
  overview: "Overview",
  users: "User directory",
  access: "Access controls",
  activity: "Activity log",
};

const navigation: { id: AdminView; label: string; icon: LucideIcon }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "users", label: "User directory", icon: Users },
  { id: "access", label: "Access controls", icon: SlidersHorizontal },
  { id: "activity", label: "Activity log", icon: Activity },
];

const statusFilters: { id: DemoStatusFilter; label: string }[] = [
  { id: "all", label: "All profiles" },
  { id: "active", label: "Active" },
  { id: "pending", label: "Pending" },
  { id: "suspended", label: "Suspended" },
];

const featureDescriptions: Record<DemoFeature, string> = {
  cards: "Let this profile explore the five fictional card finishes.",
  treasury: "Show the illustrative treasury overview and sample reports.",
  payments: "Enable the demo payment-control settings for this profile.",
};

const activityBars = [
  { label: "Mon", value: 42 },
  { label: "Tue", value: 64 },
  { label: "Wed", value: 52 },
  { label: "Thu", value: 78 },
  { label: "Fri", value: 61 },
  { label: "Sat", value: 88 },
  { label: "Sun", value: 70 },
];

export function KestrelAdmin() {
  const [entered, setEntered] = useState(false);

  return entered ? (
    <AdminWorkspace onExit={() => setEntered(false)} />
  ) : (
    <AdminAccess onEnter={() => setEntered(true)} />
  );
}

function AdminAccess({ onEnter }: { onEnter: () => void }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-4 sm:p-8">
      <div className="grid w-full max-w-6xl overflow-hidden rounded-[2rem] border border-border bg-card shadow-2xl lg:grid-cols-[1.05fr_0.95fr]">
        <section className="relative overflow-hidden bg-concept p-8 text-concept-foreground sm:p-12">
          <div
            className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-concept-foreground/10"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-concept-foreground/10"
            aria-hidden="true"
          />
          <div className="relative">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-concept-foreground text-concept">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-extrabold tracking-[0.2em]">KESTREL VAULT</p>
                <p className="text-xs text-concept-foreground/65">Administrator concept</p>
              </div>
            </div>
            <p className="mt-16 text-xs font-extrabold uppercase tracking-[0.22em] text-concept-foreground/65">
              The control room
            </p>
            <h1 className="mt-4 max-w-lg text-4xl font-extrabold leading-[1.05] tracking-[-0.04em] sm:text-5xl">
              A clearer way to manage the whole workspace.
            </h1>
            <p className="mt-6 max-w-md text-sm leading-7 text-concept-foreground/70 sm:text-base">
              Explore a polished administrator experience built around one demo administrator and a
              directory of fictional profiles.
            </p>
            <ul className="mt-10 grid gap-4 text-sm font-semibold sm:grid-cols-3 lg:grid-cols-1">
              {["One demo administrator", "Fictional sample profiles", "Local controls only"].map(
                (item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-concept-foreground/10">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ),
              )}
            </ul>
          </div>
        </section>

        <section className="flex flex-col justify-center p-7 sm:p-12">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
            <LockKeyhole className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="mt-7 text-xs font-extrabold uppercase tracking-[0.2em] text-muted-foreground">
            Administrator access
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight">Enter the demo dashboard</h2>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">
            This is a product concept, not a real banking system. No password, real account, or
            customer data is required.
          </p>
          <div
            role="note"
            className="mt-6 rounded-2xl border border-border bg-secondary p-4 text-sm leading-6 text-secondary-foreground"
          >
            <strong className="font-extrabold">Demo mode:</strong> changes are stored only in this
            page session and reset when you refresh.
          </div>
          <Button type="button" size="lg" className="mt-7 w-full rounded-xl" onClick={onEnter}>
            Enter as demo administrator
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Link
            to="/"
            className="mt-5 inline-flex items-center justify-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to homepage
          </Link>
          <p className="mt-8 text-center text-xs leading-5 text-muted-foreground">
            Kestrel Vault is a fictional design concept · Not a real bank
          </p>
        </section>
      </div>
    </main>
  );
}

function AdminWorkspace({ onExit }: { onExit: () => void }) {
  const [users, setUsers] = useState<DemoUser[]>(createDemoUsers);
  const [activity, setActivity] = useState<DemoActivity[]>(createDemoActivity);
  const [activeView, setActiveView] = useState<AdminView>("overview");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<DemoStatusFilter>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [workspaceFeatures, setWorkspaceFeatures] = useState<Record<DemoFeature, boolean>>({
    cards: true,
    treasury: true,
    payments: true,
  });

  useEffect(() => {
    if (!mobileNavOpen) window.scrollTo({ top: 0, behavior: "instant" });
  }, [activeView, mobileNavOpen]);

  const selectedUser = selectedId ? users.find((user) => user.id === selectedId) : undefined;
  const filteredUsers = filterDemoUsers(users, query, statusFilter);
  const counts: Record<DemoStatusFilter, number> = {
    all: users.length,
    active: users.filter((user) => user.status === "active").length,
    pending: users.filter((user) => user.status === "pending").length,
    suspended: users.filter((user) => user.status === "suspended").length,
  };

  function recordActivity(message: string) {
    setActivity((current) =>
      [{ id: `activity-${Date.now()}`, message, time: "Just now" }, ...current].slice(0, 10),
    );
  }

  function changeStatus(userId: string, status: DemoUserStatus) {
    const user = users.find((item) => item.id === userId);
    if (!user) return;
    setUsers((current) => updateDemoUserStatus(current, userId, status));
    recordActivity(`${user.name} · status changed to ${demoStatusLabels[status]}.`);
  }

  function changeFeature(userId: string, feature: DemoFeature, enabled: boolean) {
    const user = users.find((item) => item.id === userId);
    if (!user) return;
    setUsers((current) => updateDemoUserFeature(current, userId, feature, enabled));
    recordActivity(
      `${user.name} · ${demoFeatureLabels[feature]} ${enabled ? "enabled" : "disabled"}.`,
    );
  }

  function changeWorkspaceFeature(feature: DemoFeature, enabled: boolean) {
    setWorkspaceFeatures((current) => ({ ...current, [feature]: enabled }));
    recordActivity(
      `${demoFeatureLabels[feature]} workspace control ${enabled ? "enabled" : "disabled"}.`,
    );
  }

  function resetDemo() {
    setUsers(createDemoUsers());
    setActivity([
      {
        id: `activity-${Date.now()}`,
        message: "Demo workspace reset to its original sample data.",
        time: "Just now",
      },
      ...createDemoActivity(),
    ]);
    setWorkspaceFeatures({ cards: true, treasury: true, payments: true });
    setQuery("");
    setStatusFilter("all");
    setSelectedId(null);
    setActiveView("overview");
  }

  function selectView(view: AdminView) {
    setActiveView(view);
    setMobileNavOpen(false);
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="lg:grid lg:min-h-screen lg:grid-cols-[264px_minmax(0,1fr)]">
        <div className="hidden lg:block">
          <AdminSidebar activeView={activeView} onNavigate={selectView} />
        </div>
        {mobileNavOpen ? (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button
              type="button"
              aria-label="Close admin navigation"
              className="absolute inset-0 bg-foreground/30"
              onClick={() => setMobileNavOpen(false)}
            />
            <div className="relative h-full w-[min(86vw,320px)] shadow-2xl">
              <AdminSidebar
                activeView={activeView}
                onNavigate={selectView}
                onClose={() => setMobileNavOpen(false)}
              />
            </div>
          </div>
        ) : null}

        <div className="min-w-0">
          <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur-xl">
            <div className="flex min-h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
              <div className="flex min-w-0 items-center gap-3">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="shrink-0 rounded-xl lg:hidden"
                  aria-label="Open admin navigation"
                  onClick={() => setMobileNavOpen(true)}
                >
                  <Menu className="h-5 w-5" aria-hidden="true" />
                </Button>
                <div className="min-w-0">
                  <p className="hidden text-xs font-semibold text-muted-foreground sm:block">
                    Kestrel Vault / Demo admin
                  </p>
                  <h1 className="truncate text-base font-extrabold sm:text-lg">
                    {viewLabels[activeView]}
                  </h1>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <AdminThemeToggle />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-9 rounded-xl px-2 sm:px-3"
                  aria-label="Reset demo"
                  onClick={resetDemo}
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Reset demo</span>
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="h-9 rounded-xl px-2 sm:px-3"
                  aria-label="Exit demo"
                  onClick={onExit}
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Exit</span>
                </Button>
              </div>
            </div>
          </header>

          <main className="mx-auto max-w-[1500px] p-4 sm:p-6 lg:p-8">
            <div
              role="note"
              className="mb-6 flex items-start gap-3 rounded-2xl border border-border bg-secondary/70 px-4 py-3 text-xs leading-5 text-secondary-foreground sm:items-center"
            >
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-primary sm:mt-0"
                aria-hidden="true"
              />
              <span>
                <strong className="font-extrabold">Demo workspace.</strong> All profiles and
                activity are fictional sample data. Changes stay local and reset on refresh.
              </span>
            </div>

            {activeView === "overview" ? (
              <Overview
                users={users}
                activity={activity}
                onViewUsers={() => selectView("users")}
                onViewActivity={() => selectView("activity")}
                onManage={setSelectedId}
              />
            ) : null}
            {activeView === "users" ? (
              <UsersView
                users={users}
                filteredUsers={filteredUsers}
                query={query}
                statusFilter={statusFilter}
                counts={counts}
                onQueryChange={setQuery}
                onStatusFilterChange={setStatusFilter}
                onManage={setSelectedId}
              />
            ) : null}
            {activeView === "access" ? (
              <AccessView
                users={users}
                workspaceFeatures={workspaceFeatures}
                onToggleWorkspace={changeWorkspaceFeature}
                onManage={setSelectedId}
              />
            ) : null}
            {activeView === "activity" ? <ActivityView activity={activity} /> : null}
          </main>
        </div>
      </div>

      {selectedUser ? (
        <UserDialog
          user={selectedUser}
          onClose={() => setSelectedId(null)}
          onStatusChange={changeStatus}
          onFeatureChange={changeFeature}
        />
      ) : null}
    </div>
  );
}

function AdminSidebar({
  activeView,
  onNavigate,
  onClose,
}: {
  activeView: AdminView;
  onNavigate: (view: AdminView) => void;
  onClose?: () => void;
}) {
  return (
    <aside className="flex min-h-screen w-full flex-col bg-concept p-5 text-concept-foreground lg:min-h-full">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-concept-foreground text-concept">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-extrabold tracking-[0.16em]">KESTREL</p>
            <p className="text-[0.65rem] font-semibold tracking-[0.3em] text-concept-foreground/60">
              VAULT
            </p>
          </div>
        </div>
        {onClose ? (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="rounded-xl text-concept-foreground hover:bg-concept-foreground/10 hover:text-concept-foreground"
            aria-label="Close admin menu"
            onClick={onClose}
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </Button>
        ) : null}
      </div>

      <div className="mt-8 rounded-2xl border border-concept-foreground/15 bg-concept-foreground/5 p-3">
        <div className="flex items-center gap-2 text-xs font-bold">
          <span className="h-2 w-2 rounded-full bg-concept-foreground" aria-hidden="true" />
          Demo workspace
        </div>
        <p className="mt-2 text-xs leading-5 text-concept-foreground/60">
          Single administrator · Sample data only
        </p>
      </div>

      <nav className="mt-8 space-y-1" aria-label="Admin sections">
        {navigation.map((item) => {
          const Icon = item.icon;
          const active = item.id === activeView;
          return (
            <button
              type="button"
              key={item.id}
              aria-current={active ? "page" : undefined}
              onClick={() => onNavigate(item.id)}
              className={cn(
                "flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold transition-colors",
                active
                  ? "bg-concept-foreground text-concept"
                  : "text-concept-foreground/65 hover:bg-concept-foreground/10 hover:text-concept-foreground",
              )}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              {item.label}
              {active ? <ChevronRight className="ml-auto h-4 w-4" aria-hidden="true" /> : null}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto pt-8">
        <Link
          to="/"
          className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-concept-foreground/65 transition-colors hover:bg-concept-foreground/10 hover:text-concept-foreground"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to homepage
        </Link>
        <div className="mt-5 flex items-center gap-3 border-t border-concept-foreground/15 pt-5">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-concept-foreground/15 text-xs font-extrabold">
            AM
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold">Alex Morgan</p>
            <p className="truncate text-xs text-concept-foreground/60">Demo administrator</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

function AdminThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    setTheme(window.localStorage.getItem("kestrel-vault-theme") === "dark" ? "dark" : "light");
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    document.documentElement.style.colorScheme = nextTheme;
    window.localStorage.setItem("kestrel-vault-theme", nextTheme);
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      className="h-9 w-9 rounded-xl"
      aria-label={theme === "dark" ? "Use light admin theme" : "Use dark admin theme"}
      onClick={toggleTheme}
    >
      {theme === "dark" ? (
        <Sun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
    </Button>
  );
}

function Overview({
  users,
  activity,
  onViewUsers,
  onViewActivity,
  onManage,
}: {
  users: DemoUser[];
  activity: DemoActivity[];
  onViewUsers: () => void;
  onViewActivity: () => void;
  onManage: (id: string) => void;
}) {
  const activeCount = users.filter((user) => user.status === "active").length;
  const pendingCount = users.filter((user) => user.status === "pending").length;
  const suspendedCount = users.filter((user) => user.status === "suspended").length;

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-muted-foreground">Administrator control room</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl">
            Good morning, Alex.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
            A clear view of your fictional workspace, its sample profiles, and their access state.
          </p>
        </div>
        <Button type="button" className="w-full rounded-xl sm:w-auto" onClick={onViewUsers}>
          Manage sample users
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>

      <section
        className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        aria-label="Workspace metrics"
      >
        <MetricCard
          icon={Users}
          label="Total profiles"
          value={users.length}
          note="Fictional sample profiles"
        />
        <MetricCard
          icon={CheckCircle2}
          label="Active profiles"
          value={activeCount}
          note="Ready for demo access"
        />
        <MetricCard
          icon={Clock3}
          label="Pending review"
          value={pendingCount}
          note="Sample invitations"
        />
        <MetricCard
          icon={LockKeyhole}
          label="Suspended"
          value={suspendedCount}
          note="Restricted sample profiles"
        />
      </section>

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.85fr)]">
        <section className="glass-panel rounded-3xl border border-border bg-card p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-muted-foreground">
                Sample activity
              </p>
              <h3 className="mt-2 text-xl font-extrabold">Workspace engagement</h3>
            </div>
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-secondary-foreground">
              This week
            </span>
          </div>
          <div
            className="mt-8 flex h-52 items-end gap-2 sm:gap-3"
            role="img"
            aria-label="Illustrative sample activity from Monday through Sunday"
          >
            {activityBars.map((bar) => (
              <div key={bar.label} className="flex h-full flex-1 flex-col justify-end gap-3">
                <div className="relative flex h-full items-end overflow-hidden rounded-t-xl bg-secondary">
                  <div
                    className="w-full rounded-t-xl bg-primary/80"
                    style={{ height: `${bar.value}%` }}
                  />
                </div>
                <span className="text-center text-[0.65rem] font-bold text-muted-foreground">
                  {bar.label}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs leading-5 text-muted-foreground">
            Illustrative activity only · No real customer behavior is being tracked.
          </p>
        </section>

        <section className="glass-panel rounded-3xl border border-border bg-card p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-muted-foreground">
                Audit trail
              </p>
              <h3 className="mt-2 text-xl font-extrabold">Latest activity</h3>
            </div>
            <Activity className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
          </div>
          <div className="mt-6 space-y-4">
            {activity.slice(0, 4).map((item) => (
              <div key={item.id} className="flex gap-3">
                <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                  <Activity className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold leading-5">{item.message}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
          <Button
            type="button"
            variant="ghost"
            className="mt-6 w-full rounded-xl"
            onClick={onViewActivity}
          >
            View full activity log
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </section>
      </div>

      <section className="mt-6 glass-panel rounded-3xl border border-border bg-card p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-muted-foreground">
              Quick review
            </p>
            <h3 className="mt-2 text-xl font-extrabold">Profiles needing attention</h3>
          </div>
          <Button type="button" variant="outline" className="rounded-xl" onClick={onViewUsers}>
            Open directory
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {users
            .filter((user) => user.status !== "active")
            .map((user) => (
              <button
                type="button"
                key={user.id}
                className="flex items-center gap-3 rounded-2xl border border-border bg-secondary/50 p-4 text-left transition-colors hover:bg-secondary"
                onClick={() => onManage(user.id)}
              >
                <UserAvatar user={user} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold">{user.name}</span>
                  <span className="mt-1 block truncate text-xs text-muted-foreground">
                    {user.team} · {demoStatusLabels[user.status]}
                  </span>
                </span>
                <ChevronRight
                  className="h-4 w-4 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
              </button>
            ))}
        </div>
      </section>
    </div>
  );
}

function MetricCard({
  icon: Icon,
  label,
  value,
  note,
}: {
  icon: LucideIcon;
  label: string;
  value: number;
  note: string;
}) {
  return (
    <article className="glass-panel rounded-3xl border border-border bg-card p-5">
      <div className="flex items-center justify-between gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="text-xs font-semibold text-muted-foreground">Demo</span>
      </div>
      <p className="mt-5 text-sm font-semibold text-muted-foreground">{label}</p>
      <p className="mt-1 text-3xl font-extrabold tracking-tight">{value}</p>
      <p className="mt-2 text-xs text-muted-foreground">{note}</p>
    </article>
  );
}

function UsersView({
  users,
  filteredUsers,
  query,
  statusFilter,
  counts,
  onQueryChange,
  onStatusFilterChange,
  onManage,
}: {
  users: DemoUser[];
  filteredUsers: DemoUser[];
  query: string;
  statusFilter: DemoStatusFilter;
  counts: Record<DemoStatusFilter, number>;
  onQueryChange: (query: string) => void;
  onStatusFilterChange: (status: DemoStatusFilter) => void;
  onManage: (id: string) => void;
}) {
  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-muted-foreground">Workspace management</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.04em]">User directory</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Search, review, and manage every fictional profile in this demo workspace.
          </p>
        </div>
        <span className="text-sm font-semibold text-muted-foreground">
          {users.length} sample profiles
        </span>
      </div>

      <section className="mt-8 glass-panel rounded-3xl border border-border bg-card p-4 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <label htmlFor="demo-user-search" className="sr-only">
              Search sample users
            </label>
            <Input
              id="demo-user-search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Search name, team, or email"
              className="h-11 rounded-xl pl-10"
            />
          </div>
          <div className="flex flex-wrap gap-2" aria-label="Filter sample users">
            {statusFilters.map((filter) => (
              <button
                type="button"
                key={filter.id}
                aria-pressed={statusFilter === filter.id}
                onClick={() => onStatusFilterChange(filter.id)}
                className={cn(
                  "rounded-full border px-3 py-2 text-xs font-bold transition-colors",
                  statusFilter === filter.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground hover:bg-secondary hover:text-foreground",
                )}
              >
                {filter.label} <span className="ml-1 opacity-70">{counts[filter.id]}</span>
              </button>
            ))}
          </div>
        </div>

        {filteredUsers.length === 0 ? (
          <div className="py-16 text-center">
            <Search className="mx-auto h-8 w-8 text-muted-foreground" aria-hidden="true" />
            <h3 className="mt-4 text-lg font-extrabold">No sample profiles found</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Try a different search or status filter.
            </p>
          </div>
        ) : (
          <>
            <div className="mt-6 hidden overflow-x-auto md:block">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-xs font-extrabold uppercase tracking-[0.12em] text-muted-foreground">
                    <th className="pb-4 pr-4">Profile</th>
                    <th className="pb-4 pr-4">Team</th>
                    <th className="pb-4 pr-4">Card concept</th>
                    <th className="pb-4 pr-4">Status</th>
                    <th className="pb-4 pr-4">Last active</th>
                    <th className="pb-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="border-b border-border/70 last:border-0">
                      <td className="py-4 pr-4">
                        <div className="flex items-center gap-3">
                          <UserAvatar user={user} />
                          <div className="min-w-0">
                            <p className="font-bold">{user.name}</p>
                            <p className="mt-1 text-xs text-muted-foreground">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 pr-4 text-muted-foreground">{user.team}</td>
                      <td className="py-4 pr-4">
                        <span className="inline-flex items-center gap-2 font-semibold">
                          <CreditCard
                            className="h-4 w-4 text-muted-foreground"
                            aria-hidden="true"
                          />
                          {user.cardTier}
                        </span>
                      </td>
                      <td className="py-4 pr-4">
                        <StatusBadge status={user.status} />
                      </td>
                      <td className="py-4 pr-4 text-muted-foreground">{user.lastActive}</td>
                      <td className="py-4 text-right">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="rounded-lg"
                          onClick={() => onManage(user.id)}
                        >
                          Manage
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-5 space-y-3 md:hidden">
              {filteredUsers.map((user) => (
                <article
                  key={user.id}
                  className="rounded-2xl border border-border bg-secondary/40 p-4"
                >
                  <div className="flex items-start gap-3">
                    <UserAvatar user={user} />
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-bold">{user.name}</h3>
                      <p className="mt-1 truncate text-xs text-muted-foreground">{user.email}</p>
                    </div>
                    <StatusBadge status={user.status} />
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <p className="text-muted-foreground">Team</p>
                      <p className="mt-1 font-semibold">{user.team}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Card concept</p>
                      <p className="mt-1 font-semibold">{user.cardTier}</p>
                    </div>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="mt-4 w-full rounded-xl"
                    onClick={() => onManage(user.id)}
                  >
                    Manage profile
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </article>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}

function AccessView({
  users,
  workspaceFeatures,
  onToggleWorkspace,
  onManage,
}: {
  users: DemoUser[];
  workspaceFeatures: Record<DemoFeature, boolean>;
  onToggleWorkspace: (feature: DemoFeature, enabled: boolean) => void;
  onManage: (id: string) => void;
}) {
  return (
    <div>
      <div>
        <p className="text-sm font-semibold text-muted-foreground">Permissions and visibility</p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.04em]">Access controls</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
          Adjust the demo workspace defaults, then fine-tune individual sample profiles.
        </p>
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <section className="glass-panel rounded-3xl border border-border bg-card p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
              <Settings2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-lg font-extrabold">Workspace defaults</h3>
              <p className="mt-1 text-xs text-muted-foreground">Demo state · resets on refresh</p>
            </div>
          </div>
          <div className="mt-7 space-y-5">
            {demoFeatures.map((feature) => (
              <div key={feature} className="flex items-start gap-4">
                <div className="min-w-0 flex-1">
                  <label htmlFor={`workspace-${feature}`} className="text-sm font-bold">
                    {demoFeatureLabels[feature]}
                  </label>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    {featureDescriptions[feature]}
                  </p>
                </div>
                <Switch
                  id={`workspace-${feature}`}
                  checked={workspaceFeatures[feature]}
                  onCheckedChange={(enabled) => onToggleWorkspace(feature, enabled)}
                  aria-label={`${demoFeatureLabels[feature]} workspace control`}
                />
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-2xl bg-concept p-5 text-concept-foreground">
            <div className="flex items-center gap-2 text-sm font-extrabold">
              <LockKeyhole className="h-4 w-4" aria-hidden="true" />
              Single administrator
            </div>
            <p className="mt-3 text-xs leading-5 text-concept-foreground/70">
              Alex Morgan is the only demo administrator. Sample members cannot sign in or change
              these controls.
            </p>
          </div>
        </section>

        <section className="glass-panel rounded-3xl border border-border bg-card p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-lg font-extrabold">Profile access overrides</h3>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">
                Open a profile to change its individual demo permissions.
              </p>
            </div>
            <UserRound className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
          </div>
          <div className="mt-6 space-y-3">
            {users.map((user) => (
              <div
                key={user.id}
                className="flex items-center gap-3 rounded-2xl border border-border bg-secondary/40 p-3"
              >
                <UserAvatar user={user} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold">{user.name}</p>
                  <p className="mt-1 truncate text-xs text-muted-foreground">
                    {demoFeatures.filter((feature) => user.features[feature]).length} of{" "}
                    {demoFeatures.length} features enabled
                  </p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="shrink-0 rounded-lg"
                  onClick={() => onManage(user.id)}
                >
                  Edit
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function ActivityView({ activity }: { activity: DemoActivity[] }) {
  return (
    <div>
      <div>
        <p className="text-sm font-semibold text-muted-foreground">
          A transparent demo audit trail
        </p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-[-0.04em]">Activity log</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
          Review sample workspace events and any changes you make during this demo session.
        </p>
      </div>
      <section className="mt-8 glass-panel rounded-3xl border border-border bg-card p-5 sm:p-6">
        <div className="flex items-center gap-3 border-b border-border pb-5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
            <Activity className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-extrabold">Recent events</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Fictional activity · Local session only
            </p>
          </div>
        </div>
        <ol className="mt-6 space-y-0">
          {activity.map((item) => (
            <li key={item.id} className="relative flex gap-4 pb-7 last:pb-0">
              <div className="relative flex w-8 justify-center">
                <span className="relative z-10 mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <span
                  className="absolute bottom-[-1.75rem] top-8 w-px bg-border last:hidden"
                  aria-hidden="true"
                />
              </div>
              <div className="min-w-0 flex-1 pt-1">
                <p className="text-sm font-semibold leading-6">{item.message}</p>
                <p className="mt-1 text-xs text-muted-foreground">{item.time}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

function UserAvatar({ user }: { user: DemoUser }) {
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-extrabold text-primary">
      {user.initials}
    </span>
  );
}

function StatusBadge({ status }: { status: DemoUserStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[0.65rem] font-extrabold",
        status === "active" && "bg-primary/10 text-primary",
        status === "pending" && "bg-secondary text-secondary-foreground",
        status === "suspended" && "bg-destructive/10 text-destructive",
      )}
    >
      {demoStatusLabels[status]}
    </span>
  );
}

function UserDialog({
  user,
  onClose,
  onStatusChange,
  onFeatureChange,
}: {
  user: DemoUser;
  onClose: () => void;
  onStatusChange: (id: string, status: DemoUserStatus) => void;
  onFeatureChange: (id: string, feature: DemoFeature, enabled: boolean) => void;
}) {
  const nextStatus: DemoUserStatus = user.status === "active" ? "suspended" : "active";

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-3xl sm:max-w-xl">
        <DialogHeader>
          <div className="flex items-center gap-3 pr-8">
            <UserAvatar user={user} />
            <div>
              <DialogTitle>{user.name}</DialogTitle>
              <DialogDescription className="mt-1">
                Fictional sample profile · {user.team}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={user.status} />
          <span className="text-xs text-muted-foreground">{user.email}</span>
        </div>

        <dl className="grid grid-cols-2 gap-4 rounded-2xl bg-secondary p-4 text-sm">
          <div>
            <dt className="text-xs text-muted-foreground">Role</dt>
            <dd className="mt-1 font-bold">{user.role}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Card concept</dt>
            <dd className="mt-1 font-bold">{user.cardTier}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Joined</dt>
            <dd className="mt-1 font-bold">{user.joined}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Last active</dt>
            <dd className="mt-1 font-bold">{user.lastActive}</dd>
          </div>
        </dl>

        <section>
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            <h3 className="text-sm font-extrabold">Feature access</h3>
          </div>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">
            These switches update only this fictional profile in the current demo session.
          </p>
          <div className="mt-4 space-y-4">
            {demoFeatures.map((feature) => (
              <div key={feature} className="flex items-start gap-4">
                <div className="min-w-0 flex-1">
                  <label htmlFor={`profile-${user.id}-${feature}`} className="text-sm font-bold">
                    {demoFeatureLabels[feature]}
                  </label>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    {featureDescriptions[feature]}
                  </p>
                </div>
                <Switch
                  id={`profile-${user.id}-${feature}`}
                  checked={user.features[feature]}
                  onCheckedChange={(enabled) => onFeatureChange(user.id, feature, enabled)}
                  aria-label={`${demoFeatureLabels[feature]} access for ${user.name}`}
                />
              </div>
            ))}
          </div>
        </section>

        <DialogFooter className="gap-2 sm:space-x-0">
          <Button type="button" variant="outline" className="rounded-xl" onClick={onClose}>
            Done
          </Button>
          <Button
            type="button"
            variant={nextStatus === "active" ? "default" : "outline"}
            className="rounded-xl"
            onClick={() => onStatusChange(user.id, nextStatus)}
          >
            {nextStatus === "active" ? "Activate profile" : "Suspend profile"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
