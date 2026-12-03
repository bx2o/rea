import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  Compass,
  Database,
  Network,
  Search,
  TriangleAlert,
} from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * VIS-01 — /styleguide.
 *
 * A maintenance-facing, server-rendered page for the slide design system.
 * It renders the same tokens the reveal player consumes: the modular type
 * scale, the semantic colour namespaces, the 24px / 1.75-stroke icon grammar,
 * the four layered deck scenes and a labelled chart anatomy specimen.
 * Every colour resolves through an hsl(var(--token)) expression — no hex.
 */

export const metadata: Metadata = {
  title: "Styleguide",
  description:
    "Design-system reference for the Stremiium learning decks: type scale, token palette, icon grammar, deck scenes and chart anatomy.",
};

const TYPE_SCALE = [
  { role: "Display", token: "--fs-display", size: "56px", weight: "800", tracking: "-0.03em", font: "Space Grotesk" },
  { role: "H1", token: "--fs-h1", size: "40px", weight: "700", tracking: "-0.02em", font: "Space Grotesk" },
  { role: "H2", token: "--fs-h2", size: "30px", weight: "700", tracking: "-0.01em", font: "Space Grotesk" },
  { role: "H3", token: "--fs-h3", size: "22px", weight: "600", tracking: "0", font: "Space Grotesk" },
  { role: "Body", token: "--fs-body", size: "17px", weight: "400", tracking: "0", font: "Inter" },
  { role: "Caption", token: "--fs-caption", size: "13px", weight: "500", tracking: "0.04em", font: "Inter" },
  { role: "Data", token: "--fs-data", size: "15px", weight: "500", tracking: "0", font: "JetBrains Mono" },
] as const;

const PALETTE = [
  { label: "Background", token: "--background", css: "hsl(var(--background))", use: "Base surface" },
  { label: "Primary", token: "--primary", css: "hsl(var(--primary))", use: "ZAR green chrome" },
  { label: "Highlight", token: "--highlight", css: "hsl(var(--highlight))", use: "Accent only — never body text" },
  { label: "Docs", token: "--zone-docs", css: "hsl(var(--zone-docs))", use: "Zone 01 / chart-1" },
  { label: "Prompts", token: "--zone-prompts", css: "hsl(var(--zone-prompts))", use: "Zone 02 / chart-2" },
  { label: "Execution", token: "--zone-execution", css: "hsl(var(--zone-execution))", use: "Zone 03 / chart-3" },
  { label: "Stremiium", token: "--zone-stremiium", css: "hsl(var(--zone-stremiium))", use: "Zone 04 / chart-4" },
  { label: "REA", token: "--zone-rea", css: "hsl(var(--zone-rea))", use: "Zone 05 / chart-5" },
  { label: "Other", token: "--zone-other", css: "hsl(var(--zone-other))", use: "Zone 06 / chart-6" },
  { label: "Success", token: "--st-success", css: "hsl(var(--st-success))", use: "Status only" },
  { label: "Warning", token: "--st-warning", css: "hsl(var(--st-warning))", use: "Status only" },
  { label: "Danger", token: "--st-danger", css: "hsl(var(--st-danger))", use: "Status only" },
] as const;

const ICONS = [
  { label: "Compass", icon: Compass, use: "Orientation / hero" },
  { label: "Book", icon: BookOpen, use: "Docs / learning" },
  { label: "Network", icon: Network, use: "Councils / graph" },
  { label: "Database", icon: Database, use: "REA / storage" },
  { label: "Search", icon: Search, use: "Evidence lookup" },
  { label: "Clock", icon: Clock, use: "SLA / timing" },
  { label: "Check", icon: Check, use: "PASS / done" },
  { label: "Alert", icon: TriangleAlert, use: "Limitations / risk" },
] as const;

const SCENES = [
  {
    id: "01",
    name: "Technical blueprint",
    decks: "Repo Orientation",
    backgroundImage:
      "radial-gradient(ellipse at 18% 8%, hsl(var(--zone-docs) / 0.16), transparent 58%), repeating-linear-gradient(0deg, hsl(var(--border) / 0.55) 0 1px, transparent 1px 14px), repeating-linear-gradient(90deg, hsl(var(--border) / 0.55) 0 1px, transparent 1px 14px)",
  },
  {
    id: "02",
    name: "Command-centre radial",
    decks: "Program Brief",
    backgroundImage:
      "radial-gradient(circle at 50% 30%, hsl(var(--primary) / 0.22) 0 1px, transparent 2px 18px), radial-gradient(ellipse at 50% 8%, hsl(var(--highlight) / 0.12), transparent 62%)",
  },
  {
    id: "03",
    name: "Knowledge network",
    decks: "Prompts & Replies",
    backgroundImage:
      "radial-gradient(circle, hsl(var(--zone-stremiium) / 0.34) 0 1.2px, transparent 1.6px), radial-gradient(ellipse at 82% 12%, hsl(var(--zone-prompts) / 0.12), transparent 60%)",
  },
  {
    id: "04",
    name: "Architecture grid",
    decks: "Councils & Governance",
    backgroundImage:
      "linear-gradient(90deg, transparent 0 calc(50% - 1px), hsl(var(--highlight) / 0.3) calc(50% - 1px) calc(50% + 1px), transparent calc(50% + 1px)), repeating-linear-gradient(0deg, hsl(var(--border) / 0.55) 0 1px, transparent 1px 18px), repeating-linear-gradient(90deg, hsl(var(--border) / 0.55) 0 1px, transparent 1px 18px)",
  },
] as const;

function Section({
  id,
  index,
  title,
  lead,
  children,
}: {
  id: string;
  index: string;
  title: string;
  lead: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={`styleguide-${id}`} className="grid grid-cols-12 gap-4">
      <header className="col-span-12">
        <p className="font-mono text-xs font-semibold tracking-[0.24em] text-primary">{index}</p>
        <h2
          id={`styleguide-${id}`}
          className="mt-1 font-heading text-2xl font-semibold tracking-tight text-foreground"
        >
          {title}
        </h2>
        <p className="mt-1 max-w-3xl text-sm text-muted-foreground">{lead}</p>
      </header>
      {children}
    </section>
  );
}

export default function StyleguidePage() {
  return (
    <div className="grid grid-cols-12 gap-6">
      <header className="col-span-12">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-primary">
          C08 · Design-Creative · maintenance reference
        </p>
        <h1 className="mt-2 font-heading text-[clamp(1.9rem,4vw,3rem)] font-semibold tracking-tight">
          Slide design system
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          The tokens and composition rules shared by the four learning decks and the reveal player.
          All colours resolve through <code className="font-mono text-xs">hsl(var(--token))</code>;
          the canonical hex values live only in <code className="font-mono text-xs">lib/brand.ts</code>{" "}
          and <code className="font-mono text-xs">app/globals.css</code>.
        </p>
        <Link
          href="/learn"
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          View the decks
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </header>

      <Section
        id="type"
        index="01 / TYPE"
        title="Modular type scale"
        lead="Seven roles, one ladder. Slide headings, body copy, captions and table data use these tokens rather than ad-hoc sizes."
      >
        <div className="col-span-12 overflow-hidden rounded-xl border border-border/70 bg-card">
          <ul className="divide-y divide-border/70">
            {TYPE_SCALE.map((row) => (
              <li
                key={row.token}
                className="grid grid-cols-[6rem_minmax(0,1fr)] items-baseline gap-4 px-4 py-3 sm:grid-cols-[7rem_minmax(0,1fr)_auto]"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {row.role}
                </span>
                <span
                  className="truncate font-heading text-foreground"
                  style={{ fontSize: `var(${row.token})`, fontWeight: row.weight, letterSpacing: row.tracking }}
                >
                  Sparkling Curious 201
                </span>
                <span className="col-span-2 font-mono text-[11px] text-muted-foreground sm:col-span-1">
                  {row.size} · {row.font} · {row.tracking}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section
        id="colour"
        index="02 / COLOUR"
        title="Semantic palette"
        lead="60% surfaces, 30% zone hues, 10% highlight. Status hues are never reused for data encoding; gold is an accent, never body text."
      >
        <ul className="col-span-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {PALETTE.map((swatch) => (
            <li key={swatch.token} className="rounded-lg border border-border/70 bg-card p-3">
              <span
                aria-hidden="true"
                className="mb-3 block h-12 w-full rounded-md border border-border/60"
                style={{ backgroundColor: swatch.css }}
              />
              <p className="text-sm font-semibold text-foreground">{swatch.label}</p>
              <p className="font-mono text-[11px] text-muted-foreground">{swatch.token}</p>
              <p className="mt-1 text-[11px] text-muted-foreground">{swatch.use}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="icons"
        index="03 / ICONS"
        title="Icon grammar"
        lead="Inline lucide geometry at 24px with a 1.75 stroke and currentColor. Decorative pictographs are aria-hidden; semantic diagrams carry role=img, aria-label, title and desc."
      >
        <ul className="col-span-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {ICONS.map(({ label, icon: Icon, use }) => (
            <li
              key={label}
              className="flex items-center gap-3 rounded-lg border border-border/70 bg-card p-4"
            >
              <Icon className="size-6 shrink-0 text-primary" strokeWidth={1.75} aria-hidden="true" />
              <span>
                <span className="block text-sm font-semibold text-foreground">{label}</span>
                <span className="block text-[11px] text-muted-foreground">{use}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="col-span-12 mt-2 text-xs text-muted-foreground">
          CORE-03 replacement rule:{" "}
          <code className="font-mono">
            viewBox=&quot;0 0 24 24&quot; · width/height 24 · stroke=currentColor ·
            stroke-width=1.75 · aria-hidden=true
          </code>
        </p>
      </Section>

      <Section
        id="scenes"
        index="04 / SCENES"
        title="Layered deck scenes"
        lead="Each deck selects a distinct token-only backdrop via data-deck on the player. Grain is applied by one feTurbulence filter; no layer animates under reduced motion."
      >
        <ul className="col-span-12 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {SCENES.map((scene) => (
            <li key={scene.id} className="overflow-hidden rounded-xl border border-border/70 bg-card">
              <div
                aria-hidden="true"
                className="h-24 w-full"
                style={{ backgroundImage: scene.backgroundImage, backgroundColor: "hsl(var(--card))" }}
              />
              <div className="flex items-center justify-between gap-3 p-3">
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    <span className="font-mono text-primary">{scene.id}</span> · {scene.name}
                  </p>
                  <p className="text-[11px] text-muted-foreground">{scene.decks}</p>
                </div>
                <span className="rounded-full bg-muted px-2 py-1 font-mono text-[10px] text-muted-foreground">
                  data-deck=&quot;{scene.id}&quot;
                </span>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="chart"
        index="05 / CHART"
        title="Chart anatomy"
        lead="Gridlines, caption-style axis labels, a 2px data stroke, a legend chip and one annotation rule. Specimen figures are illustrative; deck charts always encode repository data."
      >
        <div className="col-span-12 rounded-xl border border-border/70 bg-card p-4">
          <figure role="img" aria-label="Specimen bar chart: four token-coloured values with caption-style axis labels and one highlight annotation">
            <svg
              viewBox="0 0 520 200"
              className="h-auto w-full"
              role="img"
              aria-label="Chart anatomy specimen with four zone-coloured bars, gridlines, caption-style axis labels and one gold peak annotation"
              aria-labelledby="styleguide-chart-title"
            >
              <title id="styleguide-chart-title">Chart anatomy specimen</title>
              <desc>
                Four bars in the docs, prompts, execution and stremiium zone hues with a border-token
                gridline, caption-style axis labels and one gold annotation rule.
              </desc>
              <g style={{ stroke: "hsl(var(--border))" }} strokeWidth="1" strokeDasharray="3 4">
                <path d="M48 40H500M48 90H500M48 140H500" fill="none" />
              </g>
              <g style={{ fill: "hsl(var(--muted-foreground))" }} fontSize="12">
                <text x="8" y="44">80</text>
                <text x="8" y="94">40</text>
                <text x="8" y="144">0</text>
              </g>
              <g>
                <rect x="72" y="60" width="52" height="80" rx="6" style={{ fill: "hsl(var(--zone-docs) / 0.85)" }} />
                <rect x="164" y="92" width="52" height="48" rx="6" style={{ fill: "hsl(var(--zone-prompts) / 0.85)" }} />
                <rect x="256" y="76" width="52" height="64" rx="6" style={{ fill: "hsl(var(--zone-execution) / 0.85)" }} />
                <rect x="348" y="48" width="52" height="92" rx="6" style={{ fill: "hsl(var(--zone-stremiium) / 0.85)" }} />
              </g>
              <path d="M374 40V28" style={{ stroke: "hsl(var(--highlight))" }} strokeWidth="2" />
              <text x="374" y="22" textAnchor="middle" style={{ fill: "hsl(var(--foreground))" }} fontSize="11" fontWeight="700">
                PEAK
              </text>
              <g style={{ fill: "hsl(var(--muted-foreground))" }} fontSize="11" textAnchor="middle">
                <text x="98" y="168">Docs</text>
                <text x="190" y="168">Prompts</text>
                <text x="282" y="168">Execution</text>
                <text x="374" y="168">Stremiium</text>
              </g>
            </svg>
            <figcaption className="mt-2 text-xs text-muted-foreground">
              Caption style: 13px · 0.04em tracking · one data point annotated in gold.
            </figcaption>
          </figure>
        </div>
      </Section>

      <footer
        className={cn(
          "col-span-12 mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4",
          "text-xs text-muted-foreground"
        )}
      >
        <p>
          Source of truth: <code className="font-mono">viz/app/globals.css</code> and{" "}
          <code className="font-mono">viz/lib/brand.ts</code>. Decorative motion is gated by both the
          OS preference and the in-app reduced-motion switch.
        </p>
        <Link href="/learn" className="inline-flex items-center gap-1.5 text-primary hover:underline">
          Learn decks <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </footer>
    </div>
  );
}
