import { createFileRoute } from "@tanstack/react-router";
import { Code2, MessageCircle, Link as LinkIcon, Terminal, Mail, Package } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "NYRO_ - Skript Development Server" },
      {
        name: "description",
        content:
          "Join NYRO_'s development server - Skript scripting, projects, and a community of Minecraft developers.",
      },
      { property: "og:title", content: "NYRO_ - Skript Development Server" },
      {
        property: "og:description",
        content:
          "Join NYRO_'s development server - Skript scripting, projects, and a community of Minecraft developers.",
      },
    ],
  }),
});

const DISCORD_URL = "https://discord.gg/zACusrPAn5";
const GUNS_URL = "https://guns.lol/nyro_v1";
const BBB_URL = "https://builtbybit.com/members/nyro_.709288/";
const RESOURCES_URL = "https://nyro.info";
const EMAIL = "nyro.skripts@gmail.com";

function Index() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      {/* Grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--foreground) 1px, transparent 1px), linear-gradient(to bottom, var(--foreground) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse at center, black 40%, transparent 80%)",
        }}
      />
      {/* Noise / vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06),transparent_60%)]" />

      {/* Nav */}
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2 font-mono text-sm tracking-tight">
          <Terminal className="h-4 w-4" />
          <span className="text-muted-foreground">~/</span>
          <span className="font-semibold">nyro_</span>
        </div>
        <a
          href={DISCORD_URL}
          target="_blank"
          rel="noreferrer noopener"
          className="hidden rounded-full border border-border px-4 py-2 text-xs font-medium uppercase tracking-widest transition-colors hover:bg-foreground hover:text-background sm:inline-flex"
        >
          Join Discord
        </a>
      </header>

      {/* Hero */}
      <main className="relative z-10 mx-auto max-w-6xl px-6 pb-24 pt-12 sm:pt-20">
        <div className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
          // dev server · skript focused
        </div>

        <h1 className="mt-6 text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl md:text-8xl">
          nyro
          <span className="text-muted-foreground">.pro</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
          A development server run by{" "}
          <span className="font-semibold text-foreground">NYRO_</span>. We build,
          break, and ship in{" "}
          <span className="rounded border border-border bg-card px-1.5 py-0.5 font-mono text-base">
            Skript
          </span>{" "}
          - addons, systems, and full Minecraft projects.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="group inline-flex items-center gap-3 rounded-full bg-foreground px-7 py-4 text-sm font-semibold text-background transition-transform hover:-translate-y-0.5"
          >
            <MessageCircle className="h-4 w-4" />
            Join the Discord
            <span className="font-mono text-xs opacity-60 transition-opacity group-hover:opacity-100">
              →
            </span>
          </a>
          <a
            href={RESOURCES_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="group inline-flex items-center gap-3 rounded-full border border-border px-7 py-4 text-sm font-semibold transition-colors hover:bg-card"
          >
            <Package className="h-4 w-4" />
            Resources - nyro.info
            <span className="font-mono text-xs opacity-60 transition-opacity group-hover:opacity-100">
              →
            </span>
          </a>
          <a
            href={GUNS_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="group inline-flex items-center gap-3 rounded-full border border-border px-7 py-4 text-sm font-semibold transition-colors hover:bg-card"
          >
            <LinkIcon className="h-4 w-4" />
            guns.lol/nyro_v1
          </a>
          <a
            href={BBB_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="group inline-flex items-center gap-3 rounded-full border border-border px-7 py-4 text-sm font-semibold transition-colors hover:bg-card"
          >
            <LinkIcon className="h-4 w-4" />
            BuiltByBit
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="group inline-flex items-center gap-3 rounded-full border border-border px-7 py-4 text-sm font-semibold transition-colors hover:bg-card"
          >
            <Mail className="h-4 w-4" />
            Email me
          </a>
        </div>

        {/* Cards */}
        <div className="mt-20 grid gap-4 sm:grid-cols-3">
          <Card
            icon={<Code2 className="h-5 w-5" />}
            label="Stack"
            value="Skript"
            sub="addons · parsers · systems"
          />
          <Card
            icon={<Terminal className="h-5 w-5" />}
            label="Runner"
            value="NYRO_"
            sub="lead developer"
          />
          <Card
            icon={<MessageCircle className="h-5 w-5" />}
            label="Community"
            value="Discord"
            sub="open · active · helpful"
          />
        </div>

        {/* Discord block */}
        <a
          href={DISCORD_URL}
          target="_blank"
          rel="noreferrer noopener"
          className="mt-16 flex items-center justify-between rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground sm:p-8"
        >
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              discord.gg
            </div>
            <div className="mt-2 text-2xl font-bold sm:text-3xl">
              /zACusrPAn5
            </div>
            <div className="mt-2 text-sm text-muted-foreground">
              Click to join the dev server.
            </div>
          </div>
          <div className="hidden h-14 w-14 items-center justify-center rounded-full border border-border sm:flex">
            <MessageCircle className="h-6 w-6" />
          </div>
        </a>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-6 py-8 font-mono text-xs text-muted-foreground sm:flex-row sm:items-center">
          <div>© {new Date().getFullYear()} NYRO_ · all rights reserved</div>
          <div className="flex gap-5">
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="hover:text-foreground"
            >
              discord
            </a>
            <a
              href={GUNS_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="hover:text-foreground"
            >
              guns.lol
            </a>
            <a
              href={BBB_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="hover:text-foreground"
            >
              builtbybit
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="hover:text-foreground"
            >
              email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Card({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="group rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground">
      <div className="flex items-center justify-between text-muted-foreground">
        {icon}
        <span className="font-mono text-[10px] uppercase tracking-widest">
          {label}
        </span>
      </div>
      <div className="mt-6 text-2xl font-bold">{value}</div>
      <div className="mt-1 font-mono text-xs text-muted-foreground">{sub}</div>
    </div>
  );
}
