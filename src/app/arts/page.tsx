import type { Metadata } from "next";
import Sticker from "@/components/Sticker";
import Hidden from "@/components/Hidden";
import MorseDecoder from "@/components/MorseDecoder";
import { SnakeButton } from "@/components/Snake";
import { person, photoCount, photos } from "@/content/site";

export const metadata: Metadata = {
  title: "Arts",
  description: "Street photographs by Hande Naz Kavas, two small games, and a wall of cut-out people you can move around.",
};

const byCap = (cap: string) => photos.find((p) => p.cap === cap)!;
const columns = [
  { pad: 0, items: [["Istanbul ferry", "2 / 3"], ["Vintage record shop", "2 / 3"]] },
  { pad: 72, items: [["Sailboat, Lisbon", "2 / 3"], ["Çoban", "4 / 3"]] },
  { pad: 24, items: [["Ortaköy, Istanbul", "5 / 6"], ["An island off the Turkish coast", "3 / 2"], ["Lonely tree", "2 / 3"]] },
];

const wall: { src: string; alt: string; w: number; s: React.CSSProperties; r?: number }[] = [
  { src: "three-men", alt: "Three men leaning on a ledge", w: 260, s: { left: "6%", top: 40 }, r: -3 },
  { src: "falling", alt: "A man falling backwards", w: 200, s: { left: "44%", top: 60 }, r: -8 },
  { src: "hand-catch-1", alt: "A large open stone hand", w: 320, s: { left: "39%", top: 250 } },
  { src: "embrace", alt: "A group of people embracing", w: 300, s: { right: "6%", top: 70 }, r: 3 },
  { src: "dancers-1", alt: "A man in a suit dancing", w: 150, s: { left: "22%", top: 300 }, r: -4 },
  { src: "dancers-2", alt: "A woman in a black dress dancing", w: 116, s: { right: "24%", top: 370 }, r: 5 },
  { src: "dancers-3", alt: "A woman bending to one side", w: 90, s: { left: "34%", top: 470 }, r: -6 },
  { src: "dancers-4", alt: "A dancer upside down", w: 110, s: { right: "8%", top: 420 }, r: 8 },
  { src: "long-body", alt: "A man with a very long body bending over", w: 300, s: { left: "60%", bottom: -60 } },
  { src: "hands-up", alt: "A crowd with their hands raised", w: 460, s: { left: "3%", bottom: -90 } },
  { src: "falling-grid-6", alt: "A man curled up mid-fall", w: 100, s: { left: "28%", top: 160 }, r: 18 },
  { src: "falling-grid-9", alt: "A man falling with his arms out", w: 130, s: { right: "30%", top: 30 }, r: -12 },
];

export default function Arts() {
  return (
    <>
      <section aria-labelledby="arts-h" className="arts-hero wrap">
        <Sticker className="side" src="/people/falling-grid-1.webp" width={130} rotate={-10} style={{ left: "10%", top: 70 }} />
        <Sticker className="side" src="/people/falling-grid-7.webp" width={104} rotate={14} style={{ right: "13%", top: 110 }} />
        <Sticker className="side" src="/people/falling-grid-2.webp" width={120} rotate={6} style={{ left: "24%", top: 40 }} />
        <Sticker src="/people/looking-up.webp" width="min(360px, 46vw)" style={{ left: "5%", bottom: 0 }} />
        <Sticker className="side" src="/people/long-arm.webp" width={130} style={{ right: "16%", bottom: 0 }} />
        <Sticker src="/people/hande.webp" alt="Hande's own cut-out, in the corner" width="min(150px, 30vw)" rotate={4} style={{ right: "3%", bottom: 0 }} />
        <h1 id="arts-h" className="bd">
          Arts
        </h1>
        <p>Street photographs, two small games and a wall of cut-out people you can move around.</p>
      </section>

      <section aria-labelledby="gal-h" className="section wrap">
        <div className="section-head">
          <h2 id="gal-h">Photos</h2>
          <p className="muted" style={{ margin: 0 }}>
            Viewed {photoCount} times on {person.pexels ? <a href={person.pexels}>Pexels</a> : "Pexels"}
          </p>
        </div>
        <div className="gallery">
          {columns.map((col, ci) => (
            <div key={ci} className="col" style={{ paddingTop: col.pad }}>
              {col.items.map(([cap, ratio]) => {
                const p = byCap(cap);
                return (
                  <figure key={cap}>
                    <a href={p.href} aria-label={`${p.cap} on Pexels`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.src} alt={p.alt} loading="lazy" style={{ aspectRatio: ratio }} />
                    </a>
                    <figcaption>{p.cap}</figcaption>
                  </figure>
                );
              })}
            </div>
          ))}
        </div>
        <Sticker className="side" src="/people/falling-grid-4.webp" width={90} rotate={-12} style={{ left: "34%", top: 300 }} />
        <Hidden id="arts" src="/people/falling-grid-5.webp" width={30} rotate={12} style={{ right: "2%", top: 250 }} />
      </section>

      <section id="games" aria-labelledby="toy-h" className="section wrap">
        <div className="section-head">
          <h2 id="toy-h">Games</h2>
        </div>
        <div className="games">
          <div className="game on-pink">
            <div>
              <h3 className="bd">Snake</h3>
              <p className="soft">Steer with the arrow keys or swipe on a phone. Eat the red squares and stay off your own tail. Typing &quot;snake&quot; anywhere on the site opens it too.</p>
            </div>
            <svg className="board-preview" viewBox="0 0 520 300" role="img" aria-label="Snake board: a white snake moving toward a red square">
              <path d="M70 240 H220 V130 H380" fill="none" stroke="#f2f3f5" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="430" y="116" width="28" height="28" fill="#d01f1f" />
            </svg>
            <div className="cta-row">
              <SnakeButton />
            </div>
          </div>
          <div className="game on-cobalt">
            <div>
              <h3 className="bd">Blink decoder</h3>
              <p className="soft">A small version of my blink-to-speech project. Hold the eye, or focus it and hold the space bar: short for a dot, long for a dash. A pause ends the letter.</p>
            </div>
            <MorseDecoder />
          </div>
        </div>
        <Sticker className="side" src="/people/running.webp" width={320} style={{ right: "6%", top: 96 }} />
      </section>

      <section aria-labelledby="col-h" className="section wrap" style={{ paddingBottom: 104 }}>
        <div className="section-head" style={{ marginBottom: 40 }}>
          <h2 id="col-h">Collage</h2>
          <p className="muted" style={{ margin: 0 }}>
            Drag the people anywhere. Double-click one to send it home.
          </p>
        </div>
        <div className="wall" aria-label="Collage of cut-out people">
          {wall.map((p) => (
            <Sticker key={p.src} src={`/people/${p.src}.webp`} alt={p.alt} width={p.w} rotate={p.r} style={p.s} />
          ))}
        </div>
      </section>
    </>
  );
}
