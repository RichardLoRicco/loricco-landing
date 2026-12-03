import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import {
  apps,
  counts,
  featuredApp,
  spell,
  type AppStatus,
  type FeaturedTheme,
  type StudioApp,
} from "../lib/apps";
import { EMAIL } from "../lib/site";

const gridApps = apps.filter((a) => a !== featuredApp);
const liveGrid = gridApps.filter((a) => a.status === "live");
const reviewGrid = gridApps.filter((a) => a.status === "review");
const devGrid = gridApps.filter((a) => a.status === "development");

const statusLabel: Record<AppStatus, string> = {
  live: "Live",
  review: "In review",
  development: "In development",
};

function AppIcon({ app, size }: { app: StudioApp; size: number }) {
  return (
    <span
      className="relative block shrink-0 overflow-hidden rounded-[22.5%] border border-[var(--border)]"
      style={{
        width: size,
        height: size,
        backgroundColor: app.iconIsMascot ? `${app.color}22` : undefined,
      }}
    >
      <Image
        src={app.icon}
        alt={app.iconAlt}
        width={size}
        height={size}
        sizes={`${size}px`}
        className={
          app.iconIsMascot
            ? "h-full w-full scale-[0.86] object-contain"
            : "h-full w-full object-cover"
        }
      />
    </span>
  );
}

function AppLinks({ app }: { app: StudioApp }) {
  if (!app.siteUrl && !app.appStoreUrl) {
    return <p className="text-xs text-[var(--text-muted)]">Site coming soon</p>;
  }
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
      {app.appStoreUrl && (
        <a
          href={app.appStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${app.name} on the App Store (opens in a new tab)`}
          className="link-accent"
        >
          App Store
        </a>
      )}
      {app.siteUrl && (
        <a
          href={app.siteUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${app.name} website (opens in a new tab)`}
          className="link-ink"
        >
          Website
        </a>
      )}
    </div>
  );
}

function appMeta(app: StudioApp) {
  const parts = [app.category];
  if (app.price) parts.push(app.price);
  if (app.since) parts.push(`Since ${app.since}`);
  if (app.note) parts.push(app.note);
  return parts;
}

function AppCard({ app, wide = false }: { app: StudioApp; wide?: boolean }) {
  return (
    <article className="card-surface flex h-full flex-col overflow-hidden">
      <div
        className={`flex flex-1 flex-col p-6 ${
          wide
            ? "md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_minmax(0,1fr)] md:items-start md:gap-10"
            : ""
        }`}
      >
        <div className="flex items-center gap-4">
          <AppIcon app={app} size={52} />
          <div className="min-w-0">
            <h3 className="text-xl leading-tight">{app.name}</h3>
            <p className="mt-1 text-sm text-[var(--accent)]">{app.tagline}</p>
          </div>
        </div>
        <p
          className={`mt-4 flex-1 text-[15px] leading-relaxed text-[var(--text-secondary)] pretty ${
            wide ? "md:mt-0" : ""
          }`}
        >
          {app.description}
        </p>
        <div className={wide ? "md:mt-0" : ""}>
          <p className={`meta mt-5 ${wide ? "md:mt-0" : ""}`}>
            {appMeta(app).join(" · ")}
          </p>
          <div className="mt-4 border-t border-[var(--border)] pt-4">
            <AppLinks app={app} />
          </div>
        </div>
      </div>
    </article>
  );
}

function DevRow({ app }: { app: StudioApp }) {
  return (
    <div className="grid grid-cols-[auto_1fr] items-start gap-4 border-b border-[var(--rule-color)] py-6">
      <AppIcon app={app} size={44} />
      <div className="min-w-0">
        <h3 className="text-lg leading-snug">{app.name}</h3>
        <p className="mt-0.5 text-sm text-[var(--accent)]">{app.tagline}</p>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] pretty">
          {app.description}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="meta">
            {app.category}
            {app.note && <> &middot; {app.note}</>}
          </span>
          <AppLinks app={app} />
        </div>
      </div>
    </div>
  );
}

function Phone({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative aspect-[1320/2868] overflow-hidden rounded-[18%/8.3%] border-[5px] border-(--ft-bezel) bg-(--ft-bezel) shadow-[0_24px_48px_-16px_rgba(0,0,0,0.65),0_0_0_1px_rgba(255,255,255,0.08)]">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 220px, 30vw"
        className="rounded-[15%/7%] object-cover"
      />
    </div>
  );
}

function themeVars(t: FeaturedTheme): React.CSSProperties {
  return {
    "--ft-border": t.border,
    "--ft-text": t.text,
    "--ft-accent": t.accent,
    "--ft-body": t.body,
    "--ft-label": t.label,
    "--ft-btn": t.button.bg,
    "--ft-btn-text": t.button.text,
    "--ft-btn-hover": t.button.hoverBg,
    "--ft-btn-hover-text": t.button.hoverText,
    "--ft-bezel": t.bezel,
  } as React.CSSProperties;
}

function Headline({ text, highlight }: { text: string; highlight?: string }) {
  if (!highlight || !text.endsWith(highlight)) return <>{text}</>;
  return (
    <>
      {text.slice(0, text.length - highlight.length)}
      <span className="text-(--ft-accent)">{highlight}</span>
    </>
  );
}

function Stages({
  stages,
  label,
}: {
  stages: NonNullable<FeaturedTheme["stages"]>;
  label?: string;
}) {
  return (
    <ol className="mt-6 grid max-w-md grid-cols-5 gap-2" aria-label={label}>
      {stages.map((stage, i) => (
        <li key={stage.label} className="min-w-0">
          <span
            className="relative block aspect-square overflow-hidden rounded-[22%] bg-[#202329] ring-1 ring-white/10"
            style={
              i === stages.length - 1
                ? { boxShadow: `0 0 0 1.5px ${stage.color}` }
                : undefined
            }
          >
            <Image
              src={stage.src}
              alt=""
              fill
              sizes="(min-width: 640px) 76px, 18vw"
              className="object-cover"
            />
          </span>
          <span
            className="mt-2 block truncate text-center text-xs"
            style={{ color: stage.color }}
          >
            {stage.label}
          </span>
        </li>
      ))}
    </ol>
  );
}

function Featured({ app }: { app: StudioApp }) {
  const theme = app.featuredTheme;
  if (!theme) return null;
  const shots = app.screenshots ?? [];
  return (
    <article
      aria-labelledby={`featured-${app.slug}`}
      className={`${theme.surface} featured-panel relative overflow-hidden rounded-[16px] border border-(--ft-border) text-(--ft-text)`}
      style={themeVars(theme)}
    >
      <div className="relative grid min-w-0 grid-cols-1 gap-10 p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-8 lg:p-12">
        <div className="flex min-w-0 flex-col">
          <p className="text-sm font-medium text-(--ft-accent)">
            {theme.kicker[0]} &middot; {theme.kicker[1]}
          </p>

          <div className="mt-6 flex items-center gap-4">
            <AppIcon app={app} size={60} />
            <h2
              id={`featured-${app.slug}`}
              className="text-2xl text-(--ft-text)"
            >
              {app.name}
            </h2>
          </div>

          <p
            className="mt-6 text-3xl font-medium leading-[1.08] tracking-[-0.02em] sm:text-4xl"
            style={{ fontFamily: "var(--ff-display)" }}
          >
            <Headline text={app.tagline} highlight={theme.highlight} />
          </p>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-(--ft-body) pretty">
            {app.description}
          </p>

          {theme.stages && theme.stages.length > 0 && (
            <Stages stages={theme.stages} label={theme.stagesLabel} />
          )}

          <dl className="mt-8 grid max-w-md grid-cols-3 gap-4 border-t border-white/12 pt-5">
            <div>
              <dt className="text-xs text-(--ft-label)">Price</dt>
              <dd className="mt-1 text-sm font-medium text-(--ft-text) tabular">
                {app.price}
                {app.priceNote && (
                  <span className="ml-1 font-normal text-(--ft-body)">
                    ({app.priceNote})
                  </span>
                )}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-(--ft-label)">Platform</dt>
              <dd className="mt-1 text-sm font-medium text-(--ft-text)">
                iPhone
              </dd>
            </div>
            <div>
              <dt className="text-xs text-(--ft-label)">Status</dt>
              <dd className="mt-1 text-sm font-medium text-(--ft-text)">
                {app.note ?? statusLabel[app.status]}
              </dd>
            </div>
          </dl>

          {(app.siteUrl || app.appStoreUrl) && (
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              {app.siteUrl && (
                <a
                  href={app.siteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit the ${app.name} site (opens in a new tab)`}
                  className="btn bg-(--ft-btn) text-(--ft-btn-text) hover:bg-(--ft-btn-hover) hover:text-(--ft-btn-hover-text) focus-visible:outline-(--ft-accent)"
                >
                  Visit {app.name} &rarr;
                </a>
              )}
              {app.appStoreUrl && (
                <a
                  href={app.appStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${app.name} on the App Store (opens in a new tab)`}
                  className="text-sm font-medium text-(--ft-text) underline decoration-(--ft-accent) underline-offset-4 transition-colors hover:text-(--ft-accent)"
                >
                  View on the App Store
                </a>
              )}
            </div>
          )}
        </div>

        {shots.length >= 3 && (
          <div
            className="relative mx-auto flex w-full max-w-[520px] items-center justify-center lg:max-w-none"
            aria-label={`${app.name} screenshots`}
            role="group"
          >
            <div className="relative z-0 -mr-[9%] w-[31%] origin-bottom-right translate-y-[16px] -rotate-[6deg]">
              <Phone src={shots[1].src} alt={shots[1].alt} />
            </div>
            <div className="relative z-10 w-[38%]">
              <Phone src={shots[0].src} alt={shots[0].alt} />
            </div>
            <div className="relative z-0 -ml-[9%] w-[31%] origin-bottom-left translate-y-[16px] rotate-[6deg]">
              <Phone src={shots[2].src} alt={shots[2].alt} />
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

function GroupHeading({ id, label }: { id: string; label: string }) {
  return (
    <div className="mb-8 border-b border-[var(--rule-color)] pb-4">
      <h2 id={id} className="text-2xl">
        {label}
      </h2>
    </div>
  );
}

const capitalize = (s: string) => s[0].toUpperCase() + s.slice(1);

function liveCardSpan(i: number, n: number) {
  const lastRow = n % 3;
  const inLastRow = lastRow !== 0 && i >= n - lastRow;
  const lg = !inLastRow
    ? "lg:col-span-2"
    : lastRow === 2
      ? "lg:col-span-3"
      : "lg:col-span-6";
  const md = i === n - 1 && n % 2 === 1 ? "md:col-span-2" : "";
  return `${md} ${lg}`.trim();
}

export default function Studio() {
  return (
    <section
      id="apps"
      aria-labelledby="apps-title"
      className="py-16 md:py-24"
    >
      <div className="page-gutter">
        <div className="max-w-2xl">
          <p className="eyebrow-label">Apps</p>
          <h1 id="apps-title" className="mt-3 balance">
            iPhone and web apps built in-house
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[var(--text-secondary)] pretty">
            Alongside client work, I design, build, and publish native iPhone
            and web apps, covering subscriptions, analytics, App Store review,
            and ongoing support. {capitalize(spell(counts.live))} are live on
            the App Store
            {counts.review > 0 && (
              <>
                , {spell(counts.review)} {counts.review === 1 ? "is" : "are"} in
                App Review,
              </>
            )}{" "}
            and {spell(counts.development)} more are in development. Need a web
            or iPhone app built?{" "}
            <Link href="/services/startups" className="link-accent font-medium">
              Explore startup and product services
            </Link>{" "}
            or{" "}
            <a
              href={`mailto:${EMAIL}?subject=Web%20and%20mobile%20apps`}
              className="link-ink font-medium"
            >
              send a note
            </a>
            .
          </p>
        </div>

        {featuredApp && (
          <Reveal className="mt-12">
            <Featured app={featuredApp} />
          </Reveal>
        )}

        <div className="mt-16" role="group" aria-labelledby="studio-live">
          <GroupHeading id="studio-live" label="On the App Store" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
            {liveGrid.map((app, i) => (
              <Reveal
                key={app.slug}
                delay={(i % 3) * 50}
                className={liveCardSpan(i, liveGrid.length)}
              >
                <AppCard app={app} />
              </Reveal>
            ))}
          </div>
        </div>

        {reviewGrid.length > 0 && (
          <div className="mt-16" role="group" aria-labelledby="studio-review">
            <GroupHeading id="studio-review" label="In App Review" />
            <div
              className={`grid gap-6 ${
                reviewGrid.length > 1 ? "md:grid-cols-2 xl:grid-cols-3" : ""
              }`}
            >
              {reviewGrid.map((app, i) => (
                <Reveal key={app.slug} delay={(i % 3) * 50}>
                  <AppCard app={app} wide={reviewGrid.length === 1} />
                </Reveal>
              ))}
            </div>
          </div>
        )}

        <div className="mt-16" role="group" aria-labelledby="studio-dev">
          <GroupHeading id="studio-dev" label="In development" />
          <ol className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
            {devGrid.map((app, i) => (
              <Reveal as="li" key={app.slug} delay={(i % 2) * 40}>
                <DevRow app={app} />
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
