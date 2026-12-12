import Sticker from "@/components/Sticker";
import Hidden from "@/components/Hidden";
import Tile from "@/components/Logo";
import Catch from "@/components/Catch";
import ResumeButton from "@/components/ResumeButton";
import { cv, person } from "@/content/site";


/** The CV sheet on a wall of people. Shared by /cv and the old /resume address. */
export default function CvPage() {
  return (
    <Catch>
      {/* people around the sheet */}
      <Sticker className="side" src="/people/falling-grid-1.webp" width={120} rotate={-6} style={{ left: "6%", top: 150 }} />
      <Sticker className="side" src="/people/falling-grid-2.webp" width={150} rotate={4} style={{ left: "3%", top: 420 }} />
      <Sticker className="side" src="/people/falling-grid-3.webp" width={128} rotate={-10} style={{ left: "9%", top: 700 }} />
      <Sticker className="side" src="/people/falling-grid-4.webp" width={96} rotate={8} style={{ left: "4%", top: 960 }} />
      <Sticker className="side" src="/people/falling-grid-5.webp" width={128} rotate={-4} style={{ left: "8%", top: 1220 }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="sticker side" data-faller="" data-person="" src="/people/falling.webp" alt="" aria-hidden="true" draggable={false} style={{ width: 150, left: "6%", bottom: 300, ["--t" as string]: "rotate(6deg)" }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="sticker side" data-hand="" data-person="" src="/people/hand-catch-1.webp" alt="" aria-hidden="true" draggable={false} style={{ width: 300, left: "1%", bottom: 190, ["--t" as string]: "rotate(-4deg)" }} />
      <Sticker className="side" src="/people/long-arm.webp" width={150} style={{ right: "7%", top: 200 }} />
      <Sticker className="side" src="/people/falling-grid-6.webp" width={110} rotate={12} style={{ right: "4%", top: 1040 }} />
      <Sticker className="side" src="/people/falling-grid-8.webp" width={124} rotate={-8} style={{ right: "9%", top: 1320 }} />
      <Sticker className="side" src="/people/falling-grid-9.webp" width={140} rotate={5} style={{ right: "3%", top: 1580 }} />
      <Sticker src="/people/running.webp" width={380} style={{ right: "14%", bottom: 72 }} />
      <Sticker src="/people/looking-up.webp" width={300} rotate={2} style={{ left: "calc(50% - 360px)", bottom: 60 }} />

      <article className="cv-sheet" aria-labelledby="cv-name">
        <Sticker src="/people/three-men.webp" width={220} style={{ left: 64, bottom: "100%" }} />
        <Hidden id="cv" src="/people/falling-grid-7.webp" width={30} rotate={-10} style={{ right: 18, top: 14 }} />
        <div className="cv-top">
          <div>
            <h1 id="cv-name" className="bd">
              {person.name}
            </h1>
            <p className="cv-contact">
              <a href={`mailto:${person.email}`}>{person.email}</a>
              <a href={person.github}>github.com/hande-nk</a>
              {person.linkedin && <a href={person.linkedin}>LinkedIn</a>}
              <span>{person.site}</span>
            </p>
          </div>
          <span className="no-print">
            <ResumeButton pdf={person.resumePdf} cvHref="/cv" label="Download PDF" className="btn btn-primary" printFallback />
          </span>
        </div>

        <section aria-labelledby="cv-ed">
          <h2 id="cv-ed">Education</h2>
          {cv.education.map((e) => (
            <div key={e.name} className="cv-item">
              {e.tile ? <Tile tile={e.tile} /> : <span className="tile uaa" aria-hidden="true">UAA</span>}
              <p><b>{e.name}</b></p>
              <p className="when">{e.when}</p>
              <p className="body">{e.body}</p>
            </div>
          ))}
        </section>

        <section aria-labelledby="cv-ex">
          <h2 id="cv-ex">Experience</h2>
          {cv.experience.map((x) => (
            <div key={x.org} className="cv-item">
              <Tile tile={x.tile} />
              <p>
                <b>{x.org}</b>, {x.role}
              </p>
              <p className="when">{x.when}</p>
              {x.points ? (
                <ul className="body">
                  {x.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              ) : (
                <p className="body">{x.text}</p>
              )}
            </div>
          ))}
          <div className="cv-earlier">
            <span className="tks" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logos/tks.svg" alt="" style={{ height: 12, width: "auto" }} />
            </span>
            <p style={{ margin: 0 }}>
              <b>{cv.earlier[0].org}</b>
              {cv.earlier[0].text}
            </p>
            <span />
            <p style={{ margin: 0 }}>
              <b>{cv.earlier[1].org}</b>
              {cv.earlier[1].text}
            </p>
          </div>
        </section>

        <section aria-labelledby="cv-pr" className="plain">
          <h2 id="cv-pr">Projects</h2>
          {cv.projects.map((p) => (
            <p key={p.name}>
              <b>{p.name}</b>
              {p.text}
            </p>
          ))}
        </section>

        <section aria-labelledby="cv-le">
          <h2 id="cv-le" style={{ marginBottom: 8 }}>
            Leadership
          </h2>
          <ul>
            {cv.leadership.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="cv-sk" className="plain">
          <h2 id="cv-sk" style={{ marginBottom: 12 }}>
            Skills
          </h2>
          <p>
            <b>Languages:</b> {cv.languages}
          </p>
          <p style={{ marginBottom: 0 }}>
            <b>Tech:</b> {cv.tech}
          </p>
        </section>
      </article>
    </Catch>
  );
}

