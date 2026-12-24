"use client";

import { useState } from "react";
import { FILTERS, type Filter, type Tag } from "@/content/projects";

/** The filter buttons and the rows under them. Rows arrive already rendered by the page. */
export default function ProjectList({ items }: { items: { id: string; tags: Tag[]; node: React.ReactNode }[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const shown = items.filter((p) => filter === "All" || p.tags.includes(filter));
  return (
    <>
      <div className="t-filters" role="group" aria-label="Filter projects">
        {FILTERS.map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {shown.length} {shown.length === 1 ? "project" : "projects"} shown
      </p>
      <div className="t-list">
        {shown.map((p) => (
          <article key={p.id} id={p.id}>
            {p.node}
          </article>
        ))}
      </div>
    </>
  );
}
