import type { Metadata } from "next";
import Link from "next/link";
import ProjectList from "@/components/tech/ProjectList";
import { Facts, Phone, TechEnd } from "@/components/tech/Tech";
import { projects, type Project } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Hardware, software and machine learning projects by Hande Naz Kavas, with the code, the measurements and what went wrong.",
};

/* eslint-disable @next/next/no-img-element */
const media: Record<Project["id"], React.ReactNode> = {
  midi: <img className="t-photo" src="/projects/midi-monitor.webp" alt="A monitor in the lab showing the on-screen keyboard, with violet and blue note bars falling below it" width={1500} height={1125} fetchPriority="high" />,
  plate: (
    <div className="t-phones">
      <Phone src="/projects/plate-home.webp" alt="Plate home screen with dish suggestions for focus" w={640} h={1254} />
      <Phone src="/projects/plate-week.webp" alt="Plate weekly edition with the best-feeling meal of the week" w={640} h={1254} />
    </div>
  ),
  water: <img className="t-photo" src="/projects/water-cup.webp" alt="A paper cup with taped probes, wired to a breadboard with LEDs" width={1500} height={1125} loading="lazy" />,
  adversarial: (
    <div className="t-score">
      <p>
        <b>Detection score before the attack</b>
        mAP, averaged over IoU 0.50 to 0.95
      </p>
      <div>
        {[["Faster R-CNN", 0.466], ["YOLOv5", 0.3]].map(([name, v]) => (
          <div key={name}>
            <p className="row">
              <b>{name}</b>
              <span>{Number(v).toFixed(3)}</span>
            </p>
            <div className="bar">
              <i style={{ width: `${Number(v) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  ),
  blink: (
    <div className="t-blink" role="img" aria-label="Four short blinks decode to H, two short blinks decode to I">
      <div>
        <p><i /><i /><i /><i /></p>
        <span>H</span>
      </div>
      <div>
        <p><i /><i /></p>
        <span>I</span>
      </div>
    </div>
  ),
};

function Row({ p, feature }: { p: Project; feature: boolean }) {
  return (
    <div className={feature ? "t-row feature" : "t-row"}>
      {p.href ? (
        <Link href={p.href} className="t-media" aria-label={`Open ${p.title}`}>
          {media[p.id]}
        </Link>
      ) : (
        <div className="t-media">{media[p.id]}</div>
      )}
      <div className="t-row-copy">
        <h2>{p.title}</h2>
        <p>{p.text}</p>
        {!feature && <Facts rows={p.facts} />}
        <p className="t-links">
          {p.href && (
            <Link href={p.href} className={feature ? "btn btn-primary" : undefined}>
              Open the project
            </Link>
          )}
          {p.links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </p>
      </div>
      {feature && <Facts rows={p.facts} />}
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <div className="tech">
      <section className="t-index wrap" aria-labelledby="t-title">
        <div className="t-index-head">
          <h1 id="t-title">Projects</h1>
          <p>Hardware, software and machine learning I have built, with the code, the measurements and what went wrong.</p>
        </div>
        <ProjectList items={projects.map((p, i) => ({ id: p.id, tags: p.tags, node: <Row p={p} feature={i === 0} /> }))} />
      </section>
      <TechEnd />
    </div>
  );
}
