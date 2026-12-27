import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowRight,
  Bell,
  Check,
  ChevronRight,
  Code2,
  CreditCard,
  Eye,
  Globe2,
  LayoutDashboard,
  LifeBuoy,
  Menu,
  Moon,
  PiggyBank,
  ShieldCheck,
  Sparkles,
  Sun,
  WalletCards,
  X,
} from "lucide-react";

const navigation = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#audiences" },
  { label: "Features", href: "#features" },
  { label: "Concept details", href: "#concept" },
];

const featureStrip = [
  {
    Icon: Eye,
    title: "Transparent",
    text: "Clear sample layouts make every interface state easy to understand.",
    color: "text-primary",
  },
  {
    Icon: ShieldCheck,
    title: "Security-minded",
    text: "A visual exploration of thoughtful, safety-first interface patterns.",
    color: "text-sun",
  },
  {
    Icon: PiggyBank,
    title: "Savings concept",
    text: "Fictional savings views demonstrate goals without offering accounts.",
    color: "text-sage",
  },
  {
    Icon: WalletCards,
    title: "Clear controls",
    text: "Sample card and spending controls designed for a calm experience.",
    color: "text-primary",
  },
];

const comparisonRows = [
  "Sample spending overview",
  "Illustrative cost breakdown",
  "Demo transaction tagging",
  "Concept collaboration notes",
  "Fictional team permissions",
  "Sample support menu",
];

const comparisonPlans = [
  { name: "Solo", description: "Independent work", includedRows: [0, 1, 2, 3, 4] },
  { name: "Studio", description: "Growing teams", includedRows: [0, 1, 2, 3, 4, 5] },
  { name: "Company", description: "Larger organisations", includedRows: [0, 1, 2, 3, 4, 5] },
];

const conceptFeatures = [
  {
    Icon: LayoutDashboard,
    title: "Simple dashboard",
    text: "A fictional dashboard explores how complex financial information could feel more approachable.",
  },
  {
    Icon: Bell,
    title: "Notification patterns",
    text: "Sample alerts show how a product could explain activity clearly without creating noise.",
  },
  {
    Icon: Code2,
    title: "API exploration",
    text: "Interface concepts for developer tools and integrations, with no live API or data connection.",
  },
  {
    Icon: Globe2,
    title: "Global views",
    text: "Multi-currency layouts are presented as design samples only, not as available services.",
  },
  {
    Icon: CreditCard,
    title: "Card control concept",
    text: "Fictional card settings demonstrate a clear control panel. No cards are issued or supported.",
  },
  {
    Icon: LifeBuoy,
    title: "Support experience",
    text: "A sample support journey explores helpful guidance without implying a real support team.",
  },
];

const designStats = [
  { value: "6", label: "concept feature patterns" },
  { value: "3", label: "fictional audience views" },
  { value: "1", label: "clear concept notice" },
  { value: "0", label: "real transactions" },
];

const personas = [
  {
    name: "Maya",
    role: "Fictional freelance designer",
    image: "/images/persona-maya.webp",
    goal: "Wants a sample overview that makes project income and spending categories easy to scan.",
    detail: "Persona created for visual design exploration",
  },
  {
    name: "Theo",
    role: "Fictional small-business owner",
    image: "/images/persona-theo.webp",
    goal: "Needs a concept workspace where a small team could understand sample cash-flow information.",
    detail: "Persona created for visual design exploration",
  },
  {
    name: "Amara",
    role: "Fictional operations lead",
    image: "/images/persona-amara.webp",
    goal: "Looks for clear permissions and reporting patterns in a fictional enterprise interface.",
    detail: "Persona created for visual design exploration",
  },
];

type Theme = "light" | "dark";

export function KestrelHome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("kestrel-vault-theme");
    const preferredTheme: Theme =
      savedTheme === "dark" || savedTheme === "light"
        ? savedTheme
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";

    setTheme(preferredTheme);
    document.documentElement.classList.toggle("dark", preferredTheme === "dark");
    document.documentElement.style.colorScheme = preferredTheme;
  }, []);

  function selectTheme(nextTheme: Theme) {
    setTheme(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    document.documentElement.style.colorScheme = nextTheme;
    window.localStorage.setItem("kestrel-vault-theme", nextTheme);
  }

  return (
    <div id="top" className="min-h-screen bg-background font-sans text-foreground">
      <ThemeSelector theme={theme} onSelect={selectTheme} />
      <div
        role="note"
        aria-label="Concept notice"
        className="bg-concept px-4 py-2.5 text-center text-xs font-semibold leading-5 text-concept-foreground sm:py-3 sm:text-sm sm:leading-6"
      >
        <span className="mr-1.5 inline-flex rounded-full bg-concept-foreground/10 px-2.5 py-0.5 text-[0.65rem] font-extrabold uppercase tracking-[0.14em] sm:mr-2 sm:text-xs">
          Design concept
        </span>
        Kestrel Vault is not a real bank. No accounts, payments, or financial services are offered.
      </div>

      <section className="relative isolate min-h-[720px] overflow-hidden bg-hero sm:min-h-[760px] lg:min-h-[820px]">
        <img
          src="/images/kestrel-hero.webp"
          alt=""
          width="1792"
          height="1008"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[62%_center]"
        />
        <div className="hero-shade absolute inset-0" />

        <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-6 sm:py-7 lg:px-8">
          <a href="#top" className="group inline-flex flex-col" aria-label="Kestrel Vault home">
            <span className="text-lg font-extrabold tracking-[0.2em] text-hero-foreground">KESTREL</span>
            <span className="text-xs font-semibold tracking-[0.42em] text-sun">VAULT</span>
          </a>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-hero-foreground/85 transition-colors hover:text-sun"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#concept"
              className="inline-flex items-center gap-2 rounded-full border border-hero-foreground/30 px-4 py-2 text-sm font-semibold text-hero-foreground transition-colors hover:bg-hero-foreground/10"
            >
              <Sparkles className="h-4 w-4 text-sun" aria-hidden="true" />
              Design demo
            </a>
          </nav>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hero-foreground/30 text-hero-foreground md:hidden"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>

          {menuOpen ? (
            <nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              className="absolute left-4 right-4 top-full rounded-2xl border border-hero-foreground/15 bg-hero p-4 shadow-xl md:hidden"
            >
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl px-4 py-3 text-sm font-semibold text-hero-foreground hover:bg-hero-foreground/10"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          ) : null}
        </header>

        <div className="relative z-10 mx-auto max-w-7xl px-5 pb-36 pt-12 sm:px-6 sm:pb-44 sm:pt-24 lg:px-8 lg:pb-52 lg:pt-32">
          <div className="max-w-3xl">
            <p className="mb-5 text-sm font-extrabold uppercase tracking-[0.22em] text-sun">
              Fictional banking interface
            </p>
            <h1 className="text-[2.75rem] font-extrabold leading-[1.02] tracking-[-0.04em] text-hero-foreground sm:text-6xl sm:leading-[1.04] lg:text-7xl">
              Business banking, beautifully reimagined.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-hero-foreground/80 sm:mt-6 sm:text-lg sm:leading-8">
              Kestrel Vault is a design concept exploring clear, approachable financial tools for entrepreneurs. It is not a real bank and offers no financial services.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-4">
              <a
                href="#audiences"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-extrabold text-primary-foreground shadow-lg transition-transform hover:-translate-y-0.5 sm:w-auto"
              >
                Explore the concept
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#concept"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-hero-foreground/30 bg-hero-foreground/10 px-6 py-3.5 text-sm font-bold text-hero-foreground sm:w-auto"
              >
                Read the concept notes
              </a>
            </div>
            <p className="mt-6 text-xs font-medium leading-5 text-hero-foreground/70 sm:mt-7 sm:text-sm">
              No sign-up · No real accounts · No transactions
            </p>
          </div>
        </div>
      </section>

      <div className="relative z-30 mx-auto -mt-24 max-w-6xl px-4 sm:px-6">
        <div className="grid overflow-hidden rounded-3xl border border-border bg-card shadow-xl sm:grid-cols-2 lg:grid-cols-4">
          {featureStrip.map((item) => (
            <div key={item.title} className="border-b border-border p-6 last:border-b-0 sm:p-7 sm:[&:nth-child(odd)]:border-r lg:border-b-0 lg:border-r lg:last:border-r-0">
              <item.Icon className={`h-9 w-9 ${item.color}`} strokeWidth={1.7} aria-hidden="true" />
              <h2 className="mt-5 text-lg font-extrabold">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      <main>
        <section id="audiences" className="scroll-mt-8 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-primary">Audience concepts</p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.035em] sm:text-5xl">
                Designed around different working lives
              </h2>
              <p className="mt-5 text-lg leading-8 text-muted-foreground">
                These fictional views show how one visual system could adapt to different needs. They are design samples, not real products or plans.
              </p>
            </div>

            <AudienceSection
              eyebrow="For independent work"
              title="Freelancers, entrepreneurs, and sole traders"
              text="A fictional workspace for people who want a simple overview of their business activity."
              points={["Sample plan overview", "Clear data privacy cues", "Illustrative cost breakdown", "Real-time interface concept"]}
            >
              <SoloMockup />
            </AudienceSection>

            <AudienceSection
              eyebrow="For growing teams"
              title="Small- to medium-sized businesses"
              text="A sample team workspace that explores readable activity, permissions, and shared financial workflows."
              points={["Demo transfer screens", "Sample team roles", "Illustrative reporting", "Fictional partnership tools"]}
              reverse
            >
              <TeamMockup />
            </AudienceSection>

            <AudienceSection
              eyebrow="For larger organisations"
              title="Large or enterprise-level businesses"
              text="An enterprise design concept for exploring complex permissions and global reporting without real financial connections."
              points={["Corporate card interface", "Sample global payments view", "Automated reporting concept", "Fictional support controls"]}
            >
              <EnterpriseMockup />
            </AudienceSection>
          </div>
        </section>

        <section className="bg-secondary py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-primary">Compare the views</p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.035em] sm:text-5xl">One system, three sample layouts</h2>
              <p className="mt-5 text-lg leading-8 text-muted-foreground">
                A visual comparison only—not real plans, pricing, or service availability.
              </p>
            </div>

            <div className="mt-10 grid gap-4 md:hidden">
              {comparisonPlans.map((plan) => (
                <article key={plan.name} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="text-xl font-extrabold">{plan.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-secondary px-3 py-1 text-xs font-bold text-secondary-foreground">Concept</span>
                  </div>
                  <ul className="mt-5 space-y-3">
                    {comparisonRows.map((row, rowIndex) => {
                      const included = plan.includedRows.includes(rowIndex);
                      return (
                        <li key={row} className="flex items-start gap-3 text-sm leading-6">
                          {included ? (
                            <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                          ) : (
                            <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center text-muted-foreground" aria-hidden="true">—</span>
                          )}
                          <span className={included ? "font-semibold" : "text-muted-foreground"}>{row}</span>
                        </li>
                      );
                    })}
                  </ul>
                </article>
              ))}
            </div>

            <div className="mt-12 hidden overflow-x-auto rounded-3xl border border-border bg-card shadow-lg md:block">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <caption className="sr-only">Comparison of fictional Kestrel Vault interface concepts</caption>
                <thead>
                  <tr className="bg-hero text-hero-foreground">
                    <th scope="col" className="px-6 py-5 text-sm font-bold">Concept feature</th>
                    <th scope="col" className="px-6 py-5 text-sm font-bold">Solo</th>
                    <th scope="col" className="px-6 py-5 text-sm font-bold">Studio</th>
                    <th scope="col" className="px-6 py-5 text-sm font-bold">Company</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row, rowIndex) => (
                    <tr key={row} className="border-b border-border last:border-b-0">
                      <th scope="row" className="px-6 py-5 text-sm font-semibold">{row}</th>
                      {[0, 1, 2].map((columnIndex) => (
                        <td key={columnIndex} className="px-6 py-5">
                          {rowIndex < 4 || columnIndex > 0 || rowIndex === 4 ? (
                            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                              <Check className="h-5 w-5" aria-hidden="true" />
                              <span className="sr-only">Included in this fictional concept</span>
                            </span>
                          ) : (
                            <span className="text-sm text-muted-foreground">—<span className="sr-only">Not shown in this concept</span></span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="features" className="scroll-mt-8 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-primary">Concept features</p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.035em] sm:text-5xl">What this design explores</h2>
              <p className="mt-5 text-lg leading-8 text-muted-foreground">
                Familiar financial-interface patterns, rewritten as an explicitly fictional design study.
              </p>
            </div>
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {conceptFeatures.map((feature) => (
                <article key={feature.title} className="rounded-3xl border border-border bg-card p-7 shadow-sm transition-shadow hover:shadow-lg">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-primary">
                    <feature.Icon className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 text-xl font-extrabold">{feature.title}</h3>
                  <p className="mt-3 leading-7 text-muted-foreground">{feature.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="concept" className="scroll-mt-8 bg-hero py-20 text-hero-foreground sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
            <div>
              <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-sun">Concept notes</p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.035em] sm:text-5xl">
                Every detail is labelled. Nothing is a real service.
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-hero-foreground/75">
                This homepage preserves the structure and warm visual feel of the reference while removing sign-up journeys, unsupported customer numbers, partner logos, and claims about financial products.
              </p>
              <div className="mt-10 grid grid-cols-2 gap-4">
                {designStats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-hero-foreground/15 bg-hero-foreground/5 p-5">
                    <p className="text-4xl font-extrabold text-sun">{stat.value}</p>
                    <p className="mt-2 text-sm leading-6 text-hero-foreground/70">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <ConceptDevice />
          </div>
        </section>

        <section id="personas" className="scroll-mt-8 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-primary">Fictional personas</p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.035em] sm:text-5xl">Portraits with a clear purpose</h2>
              <p className="mt-5 text-lg leading-8 text-muted-foreground">
                These portraits and profiles were created for this design concept. They are not customers and do not provide testimonials.
              </p>
            </div>
            <div className="mt-14 grid gap-7 md:grid-cols-3">
              {personas.map((persona) => (
                <article key={persona.name} className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
                  <div className="aspect-square overflow-hidden bg-secondary">
                    <img
                      src={persona.image}
                      alt={`Fictional portrait of ${persona.name}`}
                      width="1024"
                      height="1024"
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="p-7">
                    <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-primary">{persona.detail}</p>
                    <h3 className="mt-3 text-2xl font-extrabold">{persona.name}</h3>
                    <p className="mt-1 text-sm font-semibold text-muted-foreground">{persona.role}</p>
                    <p className="mt-4 leading-7 text-muted-foreground">{persona.goal}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-20 sm:pb-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-secondary px-6 py-12 text-center sm:px-12 sm:py-16">
              <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-primary">Keep exploring</p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.035em]">A financial homepage without the financial claims</h2>
              <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
                Review the fictional interface patterns or return to the top. There is no account to open and nothing to buy.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <a href="#features" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-extrabold text-primary-foreground">
                  Review the features
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a href="#top" className="inline-flex items-center rounded-full border border-border bg-card px-6 py-3.5 text-sm font-bold text-foreground">
                  Back to top
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-hero px-5 py-12 text-hero-foreground sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-lg font-extrabold tracking-[0.2em]">KESTREL <span className="text-sun">VAULT</span></p>
            <p className="mt-4 text-sm leading-6 text-hero-foreground/70">
              Kestrel Vault is a fictional design concept, not a bank. No financial services, accounts, cards, loans, payments, or transactions are available.
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold" aria-label="Footer navigation">
            <a className="hover:text-sun" href="#audiences">Audiences</a>
            <a className="hover:text-sun" href="#features">Features</a>
            <a className="hover:text-sun" href="#personas">Personas</a>
            <a className="hover:text-sun" href="#concept">Concept notice</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}

function ThemeSelector({ theme, onSelect }: { theme: Theme; onSelect: (theme: Theme) => void }) {
  return (
    <div
      role="group"
      aria-label="Theme selector"
      className="fixed bottom-4 right-4 z-50 flex items-center gap-1 rounded-full border border-theme-toggle-border bg-theme-toggle p-1.5 text-theme-toggle-foreground shadow-2xl sm:bottom-6 sm:right-6"
    >
      <span className="hidden pl-3 pr-1 text-[0.65rem] font-extrabold uppercase tracking-[0.18em] lg:inline">Theme</span>
      <button
        type="button"
        aria-label="Use light theme"
        aria-pressed={theme === "light"}
        onClick={() => onSelect("light")}
        className={`inline-flex h-10 w-10 items-center justify-center gap-2 rounded-full text-xs font-extrabold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:w-auto sm:px-3 ${theme === "light" ? "bg-theme-toggle-foreground text-theme-toggle" : "hover:bg-theme-toggle-foreground/10"}`}
      >
        <Sun className="h-4 w-4" aria-hidden="true" />
        <span className="hidden sm:inline">Light</span>
      </button>
      <button
        type="button"
        aria-label="Use dark theme"
        aria-pressed={theme === "dark"}
        onClick={() => onSelect("dark")}
        className={`inline-flex h-10 w-10 items-center justify-center gap-2 rounded-full text-xs font-extrabold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:w-auto sm:px-3 ${theme === "dark" ? "bg-theme-toggle-foreground text-theme-toggle" : "hover:bg-theme-toggle-foreground/10"}`}
      >
        <Moon className="h-4 w-4" aria-hidden="true" />
        <span className="hidden sm:inline">Dark</span>
      </button>
    </div>
  );
}

function AudienceSection({
  eyebrow,
  title,
  text,
  points,
  children,
  reverse = false,
}: {
  eyebrow: string;
  title: string;
  text: string;
  points: string[];
  children: ReactNode;
  reverse?: boolean;
}) {
  return (
    <div className="mt-16 grid items-center gap-10 sm:mt-20 sm:gap-12 lg:grid-cols-2 lg:gap-20">
      <div className={reverse ? "lg:order-2" : undefined}>
        <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-primary">{eyebrow}</p>
        <h3 className="mt-4 text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">{title}</h3>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">{text}</p>
        <ul className="mt-7 grid gap-4 sm:grid-cols-2">
          {points.map((point) => (
            <li key={point} className="flex items-start gap-3 text-sm font-semibold leading-6">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              {point}
            </li>
          ))}
        </ul>
      </div>
      <div className={reverse ? "lg:order-1" : undefined}>{children}</div>
    </div>
  );
}

function SoloMockup() {
  return (
    <div className="rounded-3xl bg-secondary p-5 sm:p-8" aria-label="Fictional solo workspace interface sample">
      <div className="rounded-2xl border border-border bg-card p-6 shadow-lg">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-primary">Sample workspace</p>
            <p className="mt-2 text-xl font-extrabold">Solo overview</p>
          </div>
          <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">Demo data</span>
        </div>
        <div className="mt-7 rounded-2xl bg-hero p-5 text-hero-foreground">
          <p className="text-xs font-semibold text-hero-foreground/70">Illustrative monthly activity</p>
          <p className="mt-2 text-3xl font-extrabold">$12,480<span className="text-lg text-hero-foreground/60">.00</span></p>
          <p className="mt-1 text-xs font-semibold text-sun">Illustrative sample data</p>
          <div className="mt-5 flex h-20 items-end gap-2" aria-hidden="true">
            <div className="h-[38%] flex-1 rounded-t bg-sun/60" />
            <div className="h-[62%] flex-1 rounded-t bg-sun/70" />
            <div className="h-[48%] flex-1 rounded-t bg-sun/60" />
            <div className="h-[82%] flex-1 rounded-t bg-sun" />
            <div className="h-[68%] flex-1 rounded-t bg-sun/80" />
            <div className="h-[92%] flex-1 rounded-t bg-sun" />
          </div>
        </div>
        <div className="mt-6 space-y-4">
          {["Sample income", "Demo expenses", "Fictional savings goal"].map((label, index) => (
            <div key={label}>
              <div className="flex items-center justify-between text-sm font-semibold">
                <span>{label}</span>
                <span className="text-muted-foreground">0{index + 1}</span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-muted">
                <div className={`h-2 rounded-full ${index === 0 ? "w-[78%] bg-primary" : index === 1 ? "w-[52%] bg-sun" : "w-[64%] bg-sage"}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TeamMockup() {
  return (
    <div className="rounded-3xl bg-hero p-5 text-hero-foreground sm:p-8" aria-label="Fictional team workspace interface sample">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-sun">Fictional team view</p>
          <p className="mt-2 text-xl font-extrabold">Studio workspace</p>
        </div>
        <span className="rounded-full bg-hero-foreground/10 px-3 py-1 text-xs font-bold">Demo only</span>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {["Activity", "Approvals", "Reports", "Roles"].map((label, index) => (
          <div key={label} className="rounded-2xl border border-hero-foreground/15 bg-hero-foreground/5 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sun/15 text-sun">
              {index % 2 === 0 ? <LayoutDashboard className="h-5 w-5" aria-hidden="true" /> : <Check className="h-5 w-5" aria-hidden="true" />}
            </div>
            <p className="mt-5 font-extrabold">{label}</p>
            <p className="mt-2 text-sm leading-6 text-hero-foreground/65">Illustrative interface panel</p>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-2xl bg-card p-5 text-card-foreground">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm font-extrabold">Sample collaboration</p>
          <span className="text-xs font-bold text-primary">No live data</span>
        </div>
        <div className="mt-4 space-y-3">
          {["Fictional design review", "Sample budget note", "Demo approval state"].map((item) => (
            <div key={item} className="flex items-center gap-3 rounded-xl bg-secondary px-4 py-3 text-sm font-semibold">
              <span className="h-2.5 w-2.5 rounded-full bg-sage" aria-hidden="true" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function EnterpriseMockup() {
  return (
    <div className="rounded-3xl border border-border bg-card p-5 shadow-lg sm:p-8" aria-label="Fictional enterprise interface sample">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-primary">Enterprise concept</p>
          <p className="mt-2 text-xl font-extrabold">Global reporting</p>
        </div>
        <Globe2 className="h-9 w-9 text-sage" strokeWidth={1.6} aria-hidden="true" />
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-2xl bg-secondary p-5">
          <p className="text-sm font-extrabold">Sample regions</p>
          <div className="mt-4 space-y-3">
            {["North", "Europe", "Asia"].map((region) => (
              <div key={region} className="flex items-center justify-between rounded-xl bg-card px-4 py-3 text-sm font-semibold">
                {region}
                <span className="text-xs text-muted-foreground">Demo</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl bg-hero p-5 text-hero-foreground">
          <p className="text-sm font-extrabold">Illustrative activity</p>
          <div className="mt-6 space-y-5">
            {[72, 48, 86, 60].map((width, index) => (
              <div key={width} className="grid grid-cols-[auto_1fr] items-center gap-3">
                <span className="text-xs font-bold text-hero-foreground/65">0{index + 1}</span>
                <div className="h-3 rounded-full bg-hero-foreground/10">
                  <div className="h-3 rounded-full bg-sun" style={{ width: `${width}%` }} />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-7 text-xs leading-5 text-hero-foreground/60">Visual sample only. No financial data or services are connected.</p>
        </div>
      </div>
    </div>
  );
}

function ConceptDevice() {
  return (
    <div className="relative mx-auto w-full max-w-md" aria-label="Fictional mobile interface sample">
      <div className="absolute -inset-5 rounded-[3rem] bg-sun/10" aria-hidden="true" />
      <div className="relative rounded-[2.5rem] border border-hero-foreground/20 bg-hero-foreground/10 p-3 shadow-2xl">
        <div className="rounded-[2rem] bg-card p-6 text-card-foreground">
          <div className="flex items-center justify-between">
            <p className="text-sm font-extrabold tracking-[0.14em]">KESTREL</p>
            <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">Concept</span>
          </div>
          <div className="mt-8 rounded-2xl bg-secondary p-5">
            <p className="text-xs font-bold text-muted-foreground">Sample overview</p>
            <p className="mt-2 text-2xl font-extrabold">A calmer dashboard</p>
            <div className="mt-5 grid grid-cols-3 gap-2" aria-hidden="true">
              <div className="h-16 rounded-xl bg-primary/20" />
              <div className="h-16 rounded-xl bg-sun/30" />
              <div className="h-16 rounded-xl bg-sage/30" />
            </div>
          </div>
          <div className="mt-5 space-y-3">
            {["Sample notification", "Fictional card control", "Demo savings goal"].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-2xl border border-border p-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-sm font-bold">{item}</span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-xs font-semibold text-muted-foreground">Not a real banking app</p>
        </div>
      </div>
    </div>
  );
}
