import Link from "next/link";
import Sticker from "@/components/Sticker";
import Hidden from "@/components/Hidden";
import Tile from "@/components/Logo";
import ResumeButton from "@/components/ResumeButton";
import CopyEmail from "@/components/CopyEmail";
import DanceFloor from "@/components/DanceFloor";
import { campus, dailyClips, ending, mediumPosts, offTheClock, person, photoCount, photos, tks, work } from "@/content/site";
import { projects } from "@/content/projects";

function Links({ dim = true }: { dim?: boolean }) {
  return (
    <span className="links" style={dim ? undefined : { color: "inherit" }}>
      {person.linkedin && <a href={person.linkedin}>LinkedIn</a>}
      <a href={person.github}>GitHub</a>
      <a href={person.medium}>Medium</a>
    </span>
  );
}

/* eslint-disable @next/next/no-img-element */
const tiles: Record<string, React.ReactNode> = {
  midi: <img src="/projects/midi-monitor.webp" alt="" loading="lazy" style={{ objectPosition: "50% 60%" }} />,
  plate: (
    <div className="tile-phones">
      <img src="/projects/plate-home.webp" alt="" loading="lazy" />
      <img src="/projects/plate-week.webp" alt="" loading="lazy" />
    </div>
  ),
  water: <img src="/projects/water-cup.webp" alt="" loading="lazy" style={{ objectPosition: "50% 55%" }} />,
};
/* eslint-enable @next/next/no-img-element */

export default function Home() {
  return (
    <>
      {/* hero */}
      <section aria-labelledby="name" className="hero wrap">
        <h1 id="name" className="bd">
          Hande Naz Kavas
        </h1>
        <div className="hero-copy">
          <p className="lede">{person.lede}</p>
          <div className="cta-row">
            <ResumeButton pdf={person.resumePdf} cvHref="/cv" />
            <a href="#contact">Email me</a>
            <a href={person.github}>GitHub</a>
          </div>
        </div>
        <div className="hero-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/people/hande-portrait.webp" alt="Hande Naz Kavas, smiling, in glasses and a black top" width={607} height={860} fetchPriority="high" />
        </div>
      </section>

      {/* projects */}
      <section id="projects" aria-labelledby="proj-h" className="home-projects wrap">
        <div className="section-head">
          <h2 id="proj-h">Projects</h2>
          <Link href="/projects">See all five</Link>
        </div>
        <ul>
          {projects
            .filter((p) => p.href)
            .map((p) => (
              <li key={p.id}>
                <Link href={p.href!}>
                  {tiles[p.id]}
                  <b>{p.title}</b>
                  <span>{p.short}</span>
                </Link>
              </li>
            ))}
        </ul>
        <Hidden id="plate" src="/people/falling-grid-2.webp" width={34} rotate={8} style={{ right: "1.2%", bottom: 8 }} />
      </section>

      {/* logos */}
      <section aria-label="Where I have studied and worked" className="logostrip">
        <ul>
          <li>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="l-tufts" src="/logos/tufts-white.svg" alt="Tufts University" style={{ height: 46, width: "auto" }} />
          </li>
          <li>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="l-bcg" src="/logos/bcg-white.svg" alt="Boston Consulting Group" style={{ height: 34, width: "auto" }} />
          </li>
          <li>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="icon" src="/logos/jumbocode-white.svg" alt="" style={{ height: 40, width: 40 }} />
            <span className="lockup-jc">JumboCode</span>
          </li>
          <li>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="icon" src="/logos/tuftsdaily-icon.svg" alt="" style={{ height: 40, width: 40, borderRadius: 6 }} />
            <span className="lockup-td">The Tufts Daily</span>
          </li>
        </ul>
        <Hidden id="strip" src="/people/falling-grid-6.webp" width={34} rotate={-12} style={{ right: "1.2%", bottom: -14 }} />
      </section>

      {/* work */}
      <section id="work" aria-labelledby="work-h" className="section wrap">
        <div className="section-head">
          <h2 id="work-h">Work</h2>
          <Link href="/cv">Full CV</Link>
        </div>
        <div className="work">
          <Sticker src="/people/three-men.webp" width={210} className="work-men" style={{ right: "14%", bottom: "100%" }} />
          {work.map((w, i) => (
            <article key={w.org} className="work-row">
              <Tile tile={w.tile} />
              <h3>
                <span className="org">{w.org}</span>
                {w.role}
              </h3>
              <div>
                {w.body.map((b) => (
                  <p key={b}>{b}</p>
                ))}
                {w.stack && <p className="label">{w.stack}</p>}
              </div>
              <p className="label when">
                {w.when[0]}
                <br />
                {w.when[1]}
              </p>
              {i === work.length - 1 && <Hidden id="daily" src="/people/falling-grid-8.webp" width={36} rotate={14} style={{ left: -26, bottom: -18 }} />}
            </article>
          ))}
        </div>
      </section>

      {/* writing */}
      <section id="writing" aria-labelledby="wr-h" className="section wrap" >
        <div className="section-head">
          <h2 id="wr-h">Writing</h2>
          <a href={person.medium}>All 14 articles</a>
        </div>
        <Hidden id="case" src="/people/falling-grid-9.webp" width={32} rotate={10} style={{ left: "1.4%", bottom: -20 }} />
        <div className="writing">
          <div className="clips">
            {dailyClips.map((c, i) => {
              const pos = [
                { left: 0, top: 0, width: "56%", r: "-2deg", fs: 30 },
                { right: 0, top: 120, width: "52%", r: "2.5deg", fs: 26 },
                { left: "6%", top: 318, width: "50%", r: "-1deg", fs: 28 },
              ][i];
              return (
                <a key={c.href} href={c.href} className="clip" style={{ left: pos.left, right: pos.right, top: pos.top, width: pos.width, ["--r" as string]: pos.r }}>
                  <span className="clip-head">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/logos/tuftsdaily-icon.svg" alt="" />
                    <span className="pub">The Tufts Daily</span>
                    <span className="date tn">{c.date}</span>
                  </span>
                  <span className="hl" style={{ fontSize: pos.fs }}>{c.title}</span>
                </a>
              );
            })}
            <Sticker src="/people/falling-grid-4.webp" width={92} rotate={-8} style={{ right: "6%", top: 330 }} />
          </div>
          <div className="medium on-pink">
            <p className="kicker soft" style={{ margin: "0 0 8px", fontFamily: "var(--font-mono)", fontSize: 13 }}>On Medium</p>
            <ul>
              {mediumPosts.map((m) => (
                <li key={m.href}>
                  <a href={m.href}>{m.title}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* campus */}
      <section aria-labelledby="campus-h" className="section wrap campus">
        <div>
          <h2 id="campus-h" className="h-section" style={{ marginBottom: 48 }}>
            On campus
          </h2>
          <ul className="roles">
            {campus.map((c) => (
              <li key={c.name}>
                <span>
                  <b>{c.name}</b>
                  <span className="muted">{c.role}</span>
                </span>
                <span className="label">{c.where}</span>
              </li>
            ))}
          </ul>
          <p className="muted pretty" style={{ margin: "32px 0 0", maxWidth: "36em" }}>
            {offTheClock}
          </p>
        </div>
        <aside className="tks-card" aria-label="Before Tufts">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logos/tks.svg" alt="The Knowledge Society" style={{ display: "block", height: 22, width: "auto", marginBottom: 18 }} />
          <p style={{ margin: "0 0 10px", fontWeight: 600 }}>{tks.title}</p>
          <p className="muted pretty" style={{ margin: "0 0 16px", fontSize: 15 }}>
            {tks.body}
          </p>
          <p className="links" style={{ fontSize: 14 }}>
            {tks.links.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </p>
          <Hidden id="tks" src="/people/falling-grid-5.webp" width={40} rotate={-20} style={{ right: -10, top: -22 }} />
        </aside>
        <div className="crowd" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/people/hands-up.webp" alt="" data-person="" loading="lazy" />
        </div>
      </section>

      {/* photos */}
      <section id="photos" aria-labelledby="ph-h" className="photos" style={{ position: "relative" }}>
        <div className="section-head wrap" style={{ marginBottom: 48 }}>
          <div>
            <h2 id="ph-h" style={{ marginBottom: 12 }}>
              Photos
            </h2>
            <p className="muted" style={{ margin: 0 }}>
              Istanbul, Lisbon and the Turkish coast. Viewed {photoCount} times on Pexels.
            </p>
          </div>
          <Link href="/arts">See them all on the Arts page</Link>
        </div>
        <div className="sprockets" aria-hidden="true" />
        <div className="strip">
          {photos.map((p, i) => (
            <a key={p.src} href={p.href}>
              <span className="label" style={{ display: "block", marginBottom: 6 }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src} alt={p.alt} loading="lazy" style={{ width: Math.round((300 * p.w) / p.h) > 420 ? 420 : Math.round((300 * p.w) / p.h) }} />
              <span className="cap">{p.cap}</span>
            </a>
          ))}
        </div>
        <div className="sprockets" aria-hidden="true" />
        <Hidden id="photos" src="/people/falling-grid-3.webp" width={34} rotate={-6} style={{ right: "3%", bottom: 30 }} />
      </section>

      {/* ending */}
      <section id="contact" aria-labelledby="end-h" className="section wrap">
        <div className="ending">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/photos/the-end.webp" alt="A vintage title card reading The End" loading="lazy" style={{ display: "block", width: "100%" }} />
          <div>
            <h2 id="end-h" className="bd">
              {ending}
            </h2>
            <p className="email-row">
              <a href={`mailto:${person.email}`}>{person.email}</a>
              <CopyEmail email={person.email} />
            </p>
            <div className="cta-row">
              <a href={`mailto:${person.email}`} className="btn btn-primary">
                Email Hande
              </a>
              <ResumeButton pdf={person.resumePdf} cvHref="/cv" className="btn btn-secondary" />
            </div>
            <p style={{ marginTop: 24 }}>
              <Links />
            </p>
          </div>
        </div>
      </section>
      <DanceFloor
        dancers={[
          { src: "/people/dancers-1.webp", width: 120, left: "14%" },
          { src: "/people/dancers-3.webp", width: 84, left: "36%" },
          { src: "/people/dancers-4.webp", width: 92, left: "56%" },
          { src: "/people/dancers-2.webp", width: 100, right: "14%" },
        ]}
      />
    </>
  );
}
