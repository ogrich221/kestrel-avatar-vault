import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import buildingAsset from "../assets/kestrel-building.webp.asset.json";
import cardsAsset from "../assets/kestrel-cards.webp.asset.json";
import videoAsset from "../assets/kestrel-building-loop.mp4.asset.json";
import { BuildingVideo } from "./building-video";
import { KestrelAssistant } from "./kestrel-assistant";
import { boundThemePosition } from "./theme-position";
import {
  isLanguageCode,
  languageOptions,
  translations,
  type LanguageCode,
  type Translate,
} from "./kestrel-translations";
import {
  SignUpDialog,
  loadPendingApplication,
  type PendingApplication,
} from "./kestrel-signup-dialog";
import { Select, SelectContent, SelectItem, SelectTrigger } from "./ui/select";
import {
  ArrowRight,
  Bell,
  Check,
  ChevronRight,
  Code2,
  CreditCard,
  Eye,
  Globe2,
  GripVertical,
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
  { labelKey: "nav.home", href: "#top" },
  { labelKey: "nav.about", href: "#audiences" },
  { labelKey: "nav.features", href: "#features" },
  { labelKey: "nav.concept", href: "#concept" },
];

const featureStrip = [
  {
    Icon: Eye,
    titleKey: "strip.transparent.title",
    textKey: "strip.transparent.text",
    color: "text-primary",
  },
  {
    Icon: ShieldCheck,
    titleKey: "strip.security.title",
    textKey: "strip.security.text",
    color: "text-sun",
  },
  {
    Icon: PiggyBank,
    titleKey: "strip.savings.title",
    textKey: "strip.savings.text",
    color: "text-sage",
  },
  {
    Icon: WalletCards,
    titleKey: "strip.controls.title",
    textKey: "strip.controls.text",
    color: "text-primary",
  },
];

const comparisonRows = [
  "comparison.rowSpending",
  "comparison.rowCosts",
  "comparison.rowTagging",
  "comparison.rowNotes",
  "comparison.rowPermissions",
  "comparison.rowSupport",
];

const comparisonPlans = [
  {
    nameKey: "comparison.solo",
    descriptionKey: "comparison.soloDescription",
    includedRows: [0, 1, 2, 3, 4],
  },
  {
    nameKey: "comparison.studio",
    descriptionKey: "comparison.studioDescription",
    includedRows: [0, 1, 2, 3, 4, 5],
  },
  {
    nameKey: "comparison.company",
    descriptionKey: "comparison.companyDescription",
    includedRows: [0, 1, 2, 3, 4, 5],
  },
];

const conceptFeatures = [
  {
    Icon: LayoutDashboard,
    titleKey: "features.dashboard.title",
    textKey: "features.dashboard.text",
  },
  {
    Icon: Bell,
    titleKey: "features.notifications.title",
    textKey: "features.notifications.text",
  },
  {
    Icon: Code2,
    titleKey: "features.api.title",
    textKey: "features.api.text",
  },
  {
    Icon: Globe2,
    titleKey: "features.global.title",
    textKey: "features.global.text",
  },
  {
    Icon: CreditCard,
    titleKey: "features.card.title",
    textKey: "features.card.text",
  },
  {
    Icon: LifeBuoy,
    titleKey: "features.support.title",
    textKey: "features.support.text",
  },
];

const designStats = [
  { value: "4.15%", labelKey: "concept.statFeatures" },
  { value: "30+", labelKey: "concept.statAudiences" },
  { value: "24/7", labelKey: "concept.statNotice" },
  { value: "$0", labelKey: "concept.statTransactions" },
];

type Theme = "light" | "dark";

export function KestrelHome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [signUpOpen, setSignUpOpen] = useState(false);
  const [pendingApplication, setPendingApplication] = useState<PendingApplication | null>(null);
  const [theme, setTheme] = useState<Theme>("light");
  const [language, setLanguage] = useState<LanguageCode>("en");
  const t: Translate = (key) => translations[language][key] ?? translations.en[key] ?? key;

  useEffect(() => {
    setPendingApplication(loadPendingApplication());
  }, []);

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

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem("kestrel-vault-language");
    if (isLanguageCode(savedLanguage)) {
      setLanguage(savedLanguage);
      document.documentElement.lang = savedLanguage;
    }
  }, []);

  function selectLanguage(nextLanguage: LanguageCode) {
    setLanguage(nextLanguage);
    document.documentElement.lang = nextLanguage;
    window.localStorage.setItem("kestrel-vault-language", nextLanguage);
  }

  function handleLanguageChange(value: string) {
    if (isLanguageCode(value)) {
      selectLanguage(value);
    }
  }

  function selectTheme(nextTheme: Theme) {
    setTheme(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    document.documentElement.style.colorScheme = nextTheme;
    window.localStorage.setItem("kestrel-vault-theme", nextTheme);
  }

  return (
    <div id="top" className="glass-home min-h-screen bg-background font-sans text-foreground">
      <ThemeSelector theme={theme} onSelect={selectTheme} t={t} />
      <KestrelAssistant open={assistantOpen} onOpenChange={setAssistantOpen} />

      <section className="relative isolate min-h-[720px] overflow-hidden bg-hero sm:min-h-[760px] lg:min-h-[820px]">
        <img
          src={buildingAsset.url}
          alt="Kestrel Vault headquarters with illuminated gold company logo"
          width="1792"
          height="1008"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[78%_center] sm:object-[65%_center]"
        />
        <div className="hero-shade absolute inset-0" />
        <BuildingVideo src={videoAsset.url} poster={buildingAsset.url} />
        <div className="hero-shade pointer-events-none absolute inset-0" />

        <header className="glass-navigation relative z-20 mx-3 mt-3 flex max-w-7xl items-center justify-between rounded-3xl px-3 py-3 sm:mx-6 sm:px-6 sm:py-4 lg:mx-auto lg:px-8">
          <div className="flex min-w-0 items-center gap-2 sm:gap-4">
            <LanguageSelector language={language} onChange={handleLanguageChange} t={t} />
            <a
              href="#top"
              className="group inline-flex shrink-0 flex-col"
              aria-label={t("nav.homeLabel")}
            >
              <span className="text-sm font-extrabold tracking-[0.12em] text-hero-foreground sm:text-lg sm:tracking-[0.2em]">
                KESTREL
              </span>
              <span className="text-xs font-semibold tracking-[0.42em] text-sun">VAULT</span>
            </a>
          </div>

          <nav className="hidden items-center gap-8 md:flex" aria-label={t("nav.main")}>
            {navigation.map((item) => (
              <a
                key={item.labelKey}
                href={item.href}
                className="text-sm font-medium text-hero-foreground/85 transition-colors hover:text-sun"
              >
                {t(item.labelKey)}
              </a>
            ))}
            <Link
              to="/admin"
              aria-label="Open admin demo"
              className="text-sm font-semibold text-hero-foreground/85 transition-colors hover:text-sun"
            >
              Admin demo
            </Link>
            <button
              type="button"
              onClick={() => setSignUpOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-sun px-4 py-2 text-sm font-extrabold text-sun-foreground shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              {pendingApplication ? "Pending approval" : "Sign up"}
            </button>
          </nav>

          <button
            type="button"
            aria-label="Open AI assistant"
            onClick={() => setAssistantOpen(true)}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-hero-foreground/30 bg-hero/60 px-3 py-2 text-xs font-bold text-hero-foreground"
          >
            <img src="/favicon.png" width="20" height="20" alt="" className="rounded-full" />
            <span className="hidden sm:inline">AI assistant</span>
            <span className="sm:hidden">AI</span>
          </button>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hero-foreground/30 text-hero-foreground md:hidden"
            aria-label={menuOpen ? t("nav.close") : t("nav.open")}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>

          {menuOpen ? (
            <nav
              id="mobile-navigation"
              aria-label={t("nav.mobile")}
              className="absolute left-4 right-4 top-full rounded-2xl border border-hero-foreground/15 bg-hero p-4 shadow-xl md:hidden"
            >
              {navigation.map((item) => (
                <a
                  key={item.labelKey}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl px-4 py-3 text-sm font-semibold text-hero-foreground hover:bg-hero-foreground/10"
                >
                  {t(item.labelKey)}
                </a>
              ))}
              <Link
                to="/admin"
                aria-label="Open admin demo"
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-4 py-3 text-sm font-semibold text-hero-foreground hover:bg-hero-foreground/10"
              >
                Admin demo
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setSignUpOpen(true);
                }}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-sun px-4 py-3 text-sm font-extrabold text-sun-foreground"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                {pendingApplication ? "Pending approval" : "Sign up"}
              </button>
            </nav>
          ) : null}
        </header>

        <div className="relative z-10 mx-auto max-w-7xl px-5 pb-36 pt-12 sm:px-6 sm:pb-44 sm:pt-24 lg:px-8 lg:pb-52 lg:pt-32">
          <div className="max-w-3xl">
            <p className="mb-5 text-sm font-extrabold uppercase tracking-[0.22em] text-sun">
              {t("hero.eyebrow")}
            </p>
            <h1 className="text-[2.75rem] font-extrabold leading-[1.02] tracking-[-0.04em] text-hero-foreground sm:text-6xl sm:leading-[1.04] lg:text-7xl">
              {t("hero.title")}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-hero-foreground/80 sm:mt-6 sm:text-lg sm:leading-8">
              {t("hero.text")}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-4">
              <button
                type="button"
                onClick={() => setSignUpOpen(true)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-extrabold text-primary-foreground shadow-lg transition-transform hover:-translate-y-0.5 sm:w-auto"
              >
                {pendingApplication ? "View approval status" : "Open an account"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href="#audiences"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-hero-foreground/30 bg-hero-foreground/10 px-6 py-3.5 text-sm font-bold text-hero-foreground sm:w-auto"
              >
                {t("hero.primary")}
              </a>
            </div>
            <p className="mt-6 text-xs font-medium leading-5 text-hero-foreground/70 sm:mt-7 sm:text-sm">
              {t("hero.note")}
            </p>
          </div>
        </div>
      </section>

      <div className="relative z-30 mx-auto -mt-24 max-w-6xl px-4 sm:px-6">
        <div className="grid overflow-hidden rounded-3xl glass-panel border border-border bg-card shadow-xl sm:grid-cols-2 lg:grid-cols-4">
          {featureStrip.map((item) => (
            <div
              key={item.titleKey}
              className="border-b border-border p-6 last:border-b-0 sm:p-7 sm:[&:nth-child(odd)]:border-r lg:border-b-0 lg:border-r lg:last:border-r-0"
            >
              <item.Icon className={`h-9 w-9 ${item.color}`} strokeWidth={1.7} aria-hidden="true" />
              <h2 className="mt-5 text-lg font-extrabold">{t(item.titleKey)}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{t(item.textKey)}</p>
            </div>
          ))}
        </div>
      </div>

      <main>
        <section
          id="card-designs"
          aria-labelledby="card-designs-title"
          className="px-5 pt-20 sm:px-6 sm:pt-28 lg:px-8"
        >
          <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl glass-panel border border-border bg-card shadow-xl">
            <div className="px-6 py-8 sm:px-10">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-primary">
                Kestrel Vault · Card design collection
              </p>
              <h2
                id="card-designs-title"
                className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl"
              >
                Five finishes. One distinctive identity.
              </h2>
              <p className="mt-3 max-w-2xl text-muted-foreground">
                From understated Standard to brushed-metal Platinum—five distinctive corporate card
                tiers crafted for modern teams and executives.
              </p>
            </div>
            <img
              src={cardsAsset.url}
              alt="Five Kestrel Vault corporate cards: ivory Standard, navy Plus, champagne Gold, charcoal Black, and silver Platinum"
              width="1792"
              height="1008"
              loading="lazy"
              className="aspect-video w-full object-cover"
            />
            <p className="px-6 py-4 text-xs text-muted-foreground sm:px-10">
              Instant virtual &amp; physical issuance · Custom spend limits
            </p>
          </div>
        </section>
        <section id="audiences" className="scroll-mt-8 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-primary">
                {t("audience.eyebrow")}
              </p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.035em] sm:text-5xl">
                {t("audience.title")}
              </h2>
              <p className="mt-5 text-lg leading-8 text-muted-foreground">{t("audience.text")}</p>
            </div>

            <AudienceSection
              eyebrow={t("audience.solo.eyebrow")}
              title={t("audience.solo.title")}
              text={t("audience.solo.text")}
              points={[
                "audience.solo.point1",
                "audience.solo.point2",
                "audience.solo.point3",
                "audience.solo.point4",
              ].map((point) => t(point))}
            >
              <SoloMockup />
            </AudienceSection>

            <AudienceSection
              eyebrow={t("audience.team.eyebrow")}
              title={t("audience.team.title")}
              text={t("audience.team.text")}
              points={[
                "audience.team.point1",
                "audience.team.point2",
                "audience.team.point3",
                "audience.team.point4",
              ].map((point) => t(point))}
              reverse
            >
              <TeamMockup />
            </AudienceSection>

            <AudienceSection
              eyebrow={t("audience.enterprise.eyebrow")}
              title={t("audience.enterprise.title")}
              text={t("audience.enterprise.text")}
              points={[
                "audience.enterprise.point1",
                "audience.enterprise.point2",
                "audience.enterprise.point3",
                "audience.enterprise.point4",
              ].map((point) => t(point))}
            >
              <EnterpriseMockup />
            </AudienceSection>
          </div>
        </section>

        <section className="bg-secondary py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-primary">
                {t("comparison.eyebrow")}
              </p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.035em] sm:text-5xl">
                {t("comparison.title")}
              </h2>
              <p className="mt-5 text-lg leading-8 text-muted-foreground">{t("comparison.text")}</p>
            </div>

            <div className="mt-10 grid gap-4 md:hidden">
              {comparisonPlans.map((plan) => (
                <article
                  key={plan.nameKey}
                  className="rounded-2xl glass-panel border border-border bg-card p-5 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="text-xl font-extrabold">{t(plan.nameKey)}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{t(plan.descriptionKey)}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-secondary px-3 py-1 text-xs font-bold text-secondary-foreground">
                      {t("comparison.concept")}
                    </span>
                  </div>
                  <ul className="mt-5 space-y-3">
                    {comparisonRows.map((rowKey, rowIndex) => {
                      const included = plan.includedRows.includes(rowIndex);
                      return (
                        <li key={rowKey} className="flex items-start gap-3 text-sm leading-6">
                          {included ? (
                            <Check
                              className="mt-1 h-4 w-4 shrink-0 text-primary"
                              aria-hidden="true"
                            />
                          ) : (
                            <span
                              className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center text-muted-foreground"
                              aria-hidden="true"
                            >
                              —
                            </span>
                          )}
                          <span className={included ? "font-semibold" : "text-muted-foreground"}>
                            {t(rowKey)}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </article>
              ))}
            </div>

            <div className="mt-12 hidden overflow-x-auto rounded-3xl glass-panel border border-border bg-card shadow-lg md:block">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <caption className="sr-only">{t("comparison.caption")}</caption>
                <thead>
                  <tr className="bg-hero text-hero-foreground">
                    <th scope="col" className="px-6 py-5 text-sm font-bold">
                      {t("comparison.feature")}
                    </th>
                    <th scope="col" className="px-6 py-5 text-sm font-bold">
                      {t("comparison.solo")}
                    </th>
                    <th scope="col" className="px-6 py-5 text-sm font-bold">
                      {t("comparison.studio")}
                    </th>
                    <th scope="col" className="px-6 py-5 text-sm font-bold">
                      {t("comparison.company")}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((rowKey, rowIndex) => (
                    <tr key={rowKey} className="border-b border-border last:border-b-0">
                      <th scope="row" className="px-6 py-5 text-sm font-semibold">
                        {t(rowKey)}
                      </th>
                      {[0, 1, 2].map((columnIndex) => (
                        <td key={columnIndex} className="px-6 py-5">
                          {rowIndex < 4 || columnIndex > 0 || rowIndex === 4 ? (
                            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                              <Check className="h-5 w-5" aria-hidden="true" />
                              <span className="sr-only">{t("comparison.included")}</span>
                            </span>
                          ) : (
                            <span className="text-sm text-muted-foreground">
                              —<span className="sr-only">{t("comparison.notIncluded")}</span>
                            </span>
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
              <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-primary">
                {t("features.eyebrow")}
              </p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.035em] sm:text-5xl">
                {t("features.title")}
              </h2>
              <p className="mt-5 text-lg leading-8 text-muted-foreground">{t("features.text")}</p>
            </div>
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {conceptFeatures.map((feature) => (
                <article
                  key={feature.titleKey}
                  className="rounded-3xl glass-panel border border-border bg-card p-7 shadow-sm transition-shadow hover:shadow-lg"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-primary">
                    <feature.Icon className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 text-xl font-extrabold">{t(feature.titleKey)}</h3>
                  <p className="mt-3 leading-7 text-muted-foreground">{t(feature.textKey)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="concept" className="scroll-mt-8 bg-hero py-20 text-hero-foreground sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
            <div>
              <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-sun">
                {t("concept.eyebrow")}
              </p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.035em] sm:text-5xl">
                {t("concept.title")}
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-hero-foreground/75">
                {t("concept.text")}
              </p>
              <div className="mt-10 grid grid-cols-2 gap-4">
                {designStats.map((stat) => (
                  <div
                    key={stat.labelKey}
                    className="rounded-2xl border border-hero-foreground/15 bg-hero-foreground/5 p-5"
                  >
                    <p className="text-4xl font-extrabold text-sun">{stat.value}</p>
                    <p className="mt-2 text-sm leading-6 text-hero-foreground/70">
                      {t(stat.labelKey)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <ConceptDevice />
          </div>
        </section>

        <section className="pb-20 sm:pb-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="glass-panel rounded-3xl bg-secondary px-6 py-12 text-center sm:px-12 sm:py-16">
              <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-primary">
                {t("cta.eyebrow")}
              </p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.035em]">{t("cta.title")}</h2>
              <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
                {t("cta.text")}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setSignUpOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-extrabold text-primary-foreground"
                >
                  {pendingApplication ? "View approval status" : "Sign up for Kestrel Vault"}
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href="#top"
                  className="inline-flex items-center rounded-full glass-panel border border-border bg-card px-6 py-3.5 text-sm font-bold text-foreground"
                >
                  {t("cta.secondary")}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-hero px-5 py-12 text-hero-foreground sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-lg font-extrabold tracking-[0.2em]">
              KESTREL <span className="text-sun">VAULT</span>
            </p>
            <p className="mt-4 text-sm leading-6 text-hero-foreground/70">{t("footer.text")}</p>
          </div>
          <nav
            className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold"
            aria-label="Footer navigation"
          >
            <a className="hover:text-sun" href="#audiences">
              {t("footer.audiences")}
            </a>
            <a className="hover:text-sun" href="#features">
              {t("footer.features")}
            </a>
            <a className="hover:text-sun" href="#card-designs">
              Card designs
            </a>
            <a className="hover:text-sun" href="#concept">
              {t("footer.concept")}
            </a>
          </nav>
        </div>
      </footer>
      <SignUpDialog
        open={signUpOpen}
        onOpenChange={setSignUpOpen}
        pendingApplication={pendingApplication}
        onApplicationChange={setPendingApplication}
      />
    </div>
  );
}

function LanguageSelector({
  language,
  onChange,
  t,
}: {
  language: LanguageCode;
  onChange: (value: string) => void;
  t: Translate;
}) {
  const currentLanguage = languageOptions.find((option) => option.code === language);

  return (
    <Select value={language} onValueChange={onChange}>
      <SelectTrigger
        aria-label={t("language.select")}
        className="h-10 w-16 shrink-0 rounded-full border-hero-foreground/30 bg-hero-foreground/10 px-2 text-xs font-bold text-hero-foreground shadow-none focus:ring-hero-foreground sm:w-40 sm:px-3 [&>svg]:h-3.5 [&>svg]:w-3.5"
      >
        <span className="flex min-w-0 items-center gap-2">
          <Globe2 className="hidden h-4 w-4 shrink-0 sm:block" aria-hidden="true" />
          <span className="sm:hidden">{currentLanguage?.short ?? "EN"}</span>
          <span className="hidden truncate sm:inline">
            {currentLanguage?.language ?? "English"}
          </span>
        </span>
      </SelectTrigger>
      <SelectContent
        align="start"
        className="w-64 max-w-[calc(100vw-2rem)] border-hero-foreground/20 bg-hero text-hero-foreground"
      >
        {languageOptions.map((option) => (
          <SelectItem
            key={option.code}
            value={option.code}
            className="cursor-pointer focus:bg-hero-foreground/10 focus:text-hero-foreground"
          >
            <span className="flex items-center gap-2">
              <span aria-hidden="true">{option.flag}</span>
              <span>{option.language}</span>
              <span className="text-xs opacity-60">{option.country}</span>
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function ThemeSelector({
  theme,
  onSelect,
  t,
}: {
  theme: Theme;
  onSelect: (theme: Theme) => void;
  t: Translate;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);
  useEffect(() => {
    function resize() {
      const rect = panel.current?.getBoundingClientRect();
      if (rect)
        setPosition((current) =>
          current
            ? boundThemePosition(
                current.x,
                current.y,
                rect.width,
                rect.height,
                window.innerWidth,
                window.innerHeight,
              )
            : null,
        );
    }
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);
  return (
    <div
      ref={panel}
      role="group"
      aria-label={t("theme.selector")}
      style={
        position ? { left: position.x, top: position.y, right: "auto", bottom: "auto" } : undefined
      }
      className="fixed bottom-4 right-4 z-50 flex items-center gap-1 rounded-full border border-theme-toggle-border bg-theme-toggle/85 p-1.5 backdrop-blur-xl text-theme-toggle-foreground shadow-2xl sm:bottom-6 sm:right-6"
    >
      <button
        type="button"
        aria-label="Move theme selector"
        title="Drag to move · Use arrow keys to reposition"
        className="flex h-10 w-7 touch-none cursor-grab items-center justify-center rounded-full hover:bg-theme-toggle-foreground/10 active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-ring"
        onPointerDown={(event) => {
          const rect = panel.current?.getBoundingClientRect();
          if (!rect) return;
          drag.current = { x: event.clientX - rect.left, y: event.clientY - rect.top };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          const rect = panel.current?.getBoundingClientRect();
          if (!drag.current || !rect) return;
          setPosition(
            boundThemePosition(
              event.clientX - drag.current.x,
              event.clientY - drag.current.y,
              rect.width,
              rect.height,
              window.innerWidth,
              window.innerHeight,
            ),
          );
        }}
        onPointerUp={() => {
          drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
        onKeyDown={(event) => {
          const rect = panel.current?.getBoundingClientRect();
          if (!rect || !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key))
            return;
          event.preventDefault();
          setPosition(
            boundThemePosition(
              rect.left + (event.key === "ArrowLeft" ? -24 : event.key === "ArrowRight" ? 24 : 0),
              rect.top + (event.key === "ArrowUp" ? -24 : event.key === "ArrowDown" ? 24 : 0),
              rect.width,
              rect.height,
              window.innerWidth,
              window.innerHeight,
            ),
          );
        }}
      >
        <GripVertical className="h-4 w-4" aria-hidden="true" />
      </button>
      <span className="hidden pl-3 pr-1 text-[0.65rem] font-extrabold uppercase tracking-[0.18em] lg:inline">
        {t("theme.label")}
      </span>
      <button
        type="button"
        aria-label={t("theme.useLight")}
        aria-pressed={theme === "light"}
        onClick={() => onSelect("light")}
        className={`inline-flex h-10 w-10 items-center justify-center gap-2 rounded-full text-xs font-extrabold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:w-auto sm:px-3 ${theme === "light" ? "bg-theme-toggle-foreground text-theme-toggle" : "hover:bg-theme-toggle-foreground/10"}`}
      >
        <Sun className="h-4 w-4" aria-hidden="true" />
        <span className="hidden sm:inline">{t("theme.light")}</span>
      </button>
      <button
        type="button"
        aria-label={t("theme.useDark")}
        aria-pressed={theme === "dark"}
        onClick={() => onSelect("dark")}
        className={`inline-flex h-10 w-10 items-center justify-center gap-2 rounded-full text-xs font-extrabold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:w-auto sm:px-3 ${theme === "dark" ? "bg-theme-toggle-foreground text-theme-toggle" : "hover:bg-theme-toggle-foreground/10"}`}
      >
        <Moon className="h-4 w-4" aria-hidden="true" />
        <span className="hidden sm:inline">{t("theme.dark")}</span>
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
    <div
      className="rounded-3xl bg-secondary p-5 sm:p-8"
      aria-label="Solo business banking dashboard"
    >
      <div className="rounded-2xl glass-panel border border-border bg-card p-6 shadow-lg">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-primary">
              Operating account
            </p>
            <p className="mt-2 text-xl font-extrabold">Solo overview</p>
          </div>
          <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
            Active
          </span>
        </div>
        <div className="mt-7 rounded-2xl bg-hero p-5 text-hero-foreground">
          <p className="text-xs font-semibold text-hero-foreground/70">Monthly cash flow</p>
          <p className="mt-2 text-3xl font-extrabold">
            $12,480<span className="text-lg text-hero-foreground/60">.00</span>
          </p>
          <p className="mt-1 text-xs font-semibold text-sun">+14.2% vs last month</p>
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
          {["Client retainers", "Operating expenses", "Tax reserve vault"].map((label, index) => (
            <div key={label}>
              <div className="flex items-center justify-between text-sm font-semibold">
                <span>{label}</span>
                <span className="text-muted-foreground">0{index + 1}</span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-muted">
                <div
                  className={`h-2 rounded-full ${index === 0 ? "w-[78%] bg-primary" : index === 1 ? "w-[52%] bg-sun" : "w-[64%] bg-sage"}`}
                />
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
    <div
      className="rounded-3xl bg-hero p-5 text-hero-foreground sm:p-8"
      aria-label="Team banking and approvals workspace"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-sun">
            Team treasury
          </p>
          <p className="mt-2 text-xl font-extrabold">Studio workspace</p>
        </div>
        <span className="rounded-full bg-hero-foreground/10 px-3 py-1 text-xs font-bold">
          Live sync
        </span>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {["Activity", "Approvals", "Reports", "Roles"].map((label, index) => (
          <div
            key={label}
            className="rounded-2xl border border-hero-foreground/15 bg-hero-foreground/5 p-5"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sun/15 text-sun">
              {index % 2 === 0 ? (
                <LayoutDashboard className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Check className="h-5 w-5" aria-hidden="true" />
              )}
            </div>
            <p className="mt-5 font-extrabold">{label}</p>
            <p className="mt-2 text-sm leading-6 text-hero-foreground/65">
              Real-time team controls
            </p>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-2xl bg-card p-5 text-card-foreground">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm font-extrabold">Recent approvals</p>
          <span className="text-xs font-bold text-primary">Up to date</span>
        </div>
        <div className="mt-4 space-y-3">
          {["Q4 vendor payout approved", "Marketing budget updated", "Payroll batch scheduled"].map(
            (item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-xl bg-secondary px-4 py-3 text-sm font-semibold"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-sage" aria-hidden="true" />
                {item}
              </div>
            ),
          )}
        </div>
      </div>
    </div>
  );
}

function EnterpriseMockup() {
  return (
    <div
      className="rounded-3xl glass-panel border border-border bg-card p-5 shadow-lg sm:p-8"
      aria-label="Enterprise multi-currency treasury dashboard"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-primary">
            Enterprise treasury
          </p>
          <p className="mt-2 text-xl font-extrabold">Global reporting</p>
        </div>
        <Globe2 className="h-9 w-9 text-sage" strokeWidth={1.6} aria-hidden="true" />
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-2xl bg-secondary p-5">
          <p className="text-sm font-extrabold">Active regions</p>
          <div className="mt-4 space-y-3">
            {[
              { region: "North", currency: "USD" },
              { region: "Europe", currency: "EUR" },
              { region: "Asia", currency: "SGD" },
            ].map(({ region, currency }) => (
              <div
                key={region}
                className="flex items-center justify-between rounded-xl bg-card px-4 py-3 text-sm font-semibold"
              >
                {region}
                <span className="text-xs font-bold text-muted-foreground">{currency}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl bg-hero p-5 text-hero-foreground">
          <p className="text-sm font-extrabold">Consolidated liquidity</p>
          <div className="mt-6 space-y-5">
            {[72, 48, 86, 60].map((width, index) => (
              <div key={width} className="grid grid-cols-[auto_1fr] items-center gap-3">
                <span className="text-xs font-bold text-hero-foreground/65">Q{index + 1}</span>
                <div className="h-3 rounded-full bg-hero-foreground/10">
                  <div className="h-3 rounded-full bg-sun" style={{ width: `${width}%` }} />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-7 text-xs leading-5 text-hero-foreground/60">
            Multi-entity balances reconciled automatically across all currencies.
          </p>
        </div>
      </div>
    </div>
  );
}

function ConceptDevice() {
  return (
    <div className="relative mx-auto w-full max-w-md" aria-label="Kestrel Vault mobile banking app">
      <div className="absolute -inset-5 rounded-[3rem] bg-sun/10" aria-hidden="true" />
      <div className="relative rounded-[2.5rem] border border-hero-foreground/20 bg-hero-foreground/10 p-3 shadow-2xl">
        <div className="rounded-[2rem] bg-card p-6 text-card-foreground">
          <div className="flex items-center justify-between">
            <p className="text-sm font-extrabold tracking-[0.14em]">KESTREL</p>
            <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
              Verified
            </span>
          </div>
          <div className="mt-8 rounded-2xl bg-secondary p-5">
            <p className="text-xs font-bold text-muted-foreground">Treasury overview</p>
            <p className="mt-2 text-2xl font-extrabold">$48,920.00</p>
            <div className="mt-5 grid grid-cols-3 gap-2" aria-hidden="true">
              <div className="h-16 rounded-xl bg-primary/20" />
              <div className="h-16 rounded-xl bg-sun/30" />
              <div className="h-16 rounded-xl bg-sage/30" />
            </div>
          </div>
          <div className="mt-5 space-y-3">
            {["Instant wire alert", "Virtual card freeze", "Automated tax vault"].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-2xl border border-border p-4"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-sm font-bold">{item}</span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-xs font-semibold text-muted-foreground">
            Protected by biometric &amp; 2FA security
          </p>
        </div>
      </div>
    </div>
  );
}
