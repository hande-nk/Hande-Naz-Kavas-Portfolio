import type { Metadata } from "next";
import Link from "next/link";
import Sticker from "@/components/Sticker";
import Hidden from "@/components/Hidden";
import PlatePhones from "@/components/PlatePhones";

export const metadata: Metadata = {
  title: "Plate",
  description: "Plate, a social health app for Tufts students that matches a photo of your plate to that day's dining hall menu. In progress.",
};

const Arrow = () => (
  <svg className="arrow" aria-hidden="true" width="28" height="14" viewBox="0 0 28 14" fill="none" stroke="#5c6270" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 7h24M19 1l6 6-6 6" />
  </svg>
);
const icon = { width: 36, height: 36, viewBox: "0 0 32 32", fill: "none", stroke: "#f5b82e", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export default function PlatePage() {
  return (
    <>
      <section aria-labelledby="pl-h" className="case-hero on-mustard">
        <p className="note soft">Screens from the design, with sample data</p>
        <div className="grid">
          <div className="copy" style={{ paddingBottom: 72 }}>
            <p className="label" style={{ color: "var(--slate)", margin: "0 0 16px" }}>
              Personal project, in progress, 2026
            </p>
            <h1 id="pl-h" className="bd">
              Plate
            </h1>
            <p className="big">A social health app for Tufts students. Snap your plate, and Plate matches it to that day&apos;s menu at Carm, Dewick or Hodgdon.</p>
            <p className="soft pretty" style={{ margin: 0 }}>
              It logs dishes and servings, remembers how you rated lunch, and helps with dietary needs. It is built to help you feel better, not to count calories.
            </p>
          </div>
          <PlatePhones big />
        </div>
        <Hidden id="case" src="/people/falling-grid-9.webp" width={32} rotate={10} style={{ left: 22, bottom: 18 }} />
      </section>

      <section aria-labelledby="why-h" className="section wrap two-col">
        <h2 id="why-h" className="h-section">
          Why
        </h2>
        <div style={{ maxWidth: "40em" }}>
          <p className="big">Tufts posts every dining hall menu each day, but nothing connects what is served to how you feel. Most food apps count calories.</p>
          <p className="muted pretty" style={{ margin: 0 }}>
            I want an app that already knows what Dewick is serving tonight, so logging a meal takes one photo, and that helps a friend find soup when they are sick.
          </p>
        </div>
        <Sticker src="/people/looking-up.webp" width={240} rotate={-4} className="side" style={{ left: "5%", top: 290 }} />
      </section>

      <section aria-labelledby="how-h" className="section wrap">
        <h2 id="how-h" className="h-section" style={{ marginBottom: 64 }}>
          How it works
        </h2>
        <ol className="flow">
          <li>
            <svg {...icon}><rect x="3" y="8" width="26" height="19" rx="4" /><circle cx="16" cy="17.5" r="5" /><path d="M11 8l2-3h6l2 3" /></svg>
            <b>Snap the plate</b>
            <p>One photo, taken at the table.</p>
            <Arrow />
          </li>
          <li>
            <svg {...icon}><path d="M6 5h20v22H6z" /><path d="M10 11h12M10 16h12M10 21h8" /></svg>
            <b>Match the menu</b>
            <p>The model only guesses from what Carm, Dewick or Hodgdon is serving that day.</p>
            <Arrow />
          </li>
          <li>
            <svg {...icon}><circle cx="16" cy="16" r="11" /><circle cx="16" cy="16" r="5" /></svg>
            <b>Estimate servings</b>
            <p>Each dish gets a serving size you can fix with a tap.</p>
            <Arrow />
          </li>
          <li>
            <svg {...icon}><path d="M5 26V14M12 26V8M19 26V17M26 26V11" /></svg>
            <b>Log, rate, look back</b>
            <p>Ratings and history feed a personal trend model and dietary help.</p>
          </li>
        </ol>
      </section>

      <section aria-labelledby="now-h" className="section wrap two-col">
        <h2 id="now-h" className="h-section">
          Where it is
        </h2>
        <div style={{ maxWidth: "40em" }}>
          <p className="big">An MVP works end to end. I am finding its gaps and restructuring it before more people use it.</p>
          <p className="muted pretty" style={{ margin: 0 }}>
            This page grows as the build does: what broke, what I changed and why.
          </p>
        </div>
      </section>

      <nav aria-label="More projects" className="next-projects">
        <Link href="/#projects" className="on-cobalt">
          <span className="label" style={{ display: "block", color: "#e6e9ff", marginBottom: 10 }}>
            Next project
          </span>
          <span className="bd">Blink-to-speech</span>
        </Link>
        <Link href="/#projects" className="on-mint">
          <span className="label" style={{ display: "block", color: "var(--slate)", marginBottom: 10 }}>
            Next project
          </span>
          <span className="bd">Adversarial perception</span>
        </Link>
        <Sticker src="/people/falling-grid-8.webp" width={120} rotate={-8} style={{ left: "calc(50% - 60px)", top: -64 }} />
      </nav>
    </>
  );
}
