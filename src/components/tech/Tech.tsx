import Link from "next/link";
import { person } from "@/content/site";

/** Shared building blocks for /projects and its pages. Styles are in app/tech.css. */

export function TechHero({ title, lead, note, actions, children }: { title: string; lead: string; note: string; actions: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="t-hero wrap" aria-labelledby="t-title">
      <div className="t-hero-copy">
        <div>
          <h1 id="t-title">{title}</h1>
          <p className="t-lead">{lead}</p>
        </div>
        <div>
          <p className="t-note">{note}</p>
          <div className="t-actions">{actions}</div>
        </div>
      </div>
      <div className="t-hero-media">{children}</div>
    </section>
  );
}

export function Specs({ items }: { items: [value: string, label: string][] }) {
  return (
    <dl className="t-specs" aria-label="Specifications">
      {items.map(([value, label]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Problems({ rows, limits }: { rows: { title: string; what: string; fix: string }[]; limits: string[] }) {
  return (
    <section className="t-problems wrap" aria-labelledby="problems-h">
      <h2 id="problems-h" className="t-h2">
        Problems
      </h2>
      <div className="t-problem-list">
        {rows.map((r) => (
          <div key={r.title}>
            <h3>{r.title}</h3>
            <p className="what">{r.what}</p>
            <p>{r.fix}</p>
          </div>
        ))}
      </div>
      <h3 className="t-h3">Known limits</h3>
      <ul>
        {limits.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
    </section>
  );
}

export function Facts({ rows, lead = false }: { rows: [string, string][]; lead?: boolean }) {
  return (
    <dl className={`t-facts${lead ? " lead" : ""}`}>
      {rows.map(([a, b]) => (
        <div key={a}>
          <dt>{a}</dt>
          <dd>{b}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Phone({ src, alt, w, h, priority = false, className = "" }: { src: string; alt: string; w: number; h: number; priority?: boolean; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={`t-phone ${className}`} src={src} alt={alt} width={w} height={h} loading={priority ? undefined : "lazy"} />;
}

export function TechEnd() {
  return (
    <nav className="t-end wrap" aria-label="More">
      <Link href="/projects">All projects</Link>
      <span>
        <a href={`mailto:${person.email}`}>{person.email}</a>
        <a href={person.github}>GitHub</a>
      </span>
    </nav>
  );
}
