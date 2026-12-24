import type { Metadata } from "next";
import MatchDemo from "@/components/tech/MatchDemo";
import { Facts, Phone, Problems, Specs, TechEnd, TechHero } from "@/components/tech/Tech";
import { REPOS } from "@/content/projects";

export const metadata: Metadata = {
  title: "Plate",
  description: "Plate is a food journal that asks how a meal made you feel, recognizes dishes on your phone and learns which food helps you.",
};

const SCREENS = [
  { src: "/projects/plate-goals.webp", h: 1113, alt: "Profile screen with the goals Energy, Recovery, Focus and Comfort", cap: "You choose up to two goals. Suggestions come from plates in the last 60 days that left you feeling that way." },
  { src: "/projects/plate-case.webp", h: 1151, alt: "Case File No. 1, a pinboard of eight story clues", cap: "Logging plates opens a mystery told by Safiye Hanım. This is the first case, with all eight clues found." },
  { src: "/projects/plate-privacy.webp", h: 874, alt: "Settings for notifications and privacy", cap: "Calorie numbers can be hidden. Notifications stop at 9 pm, and photos stay on the phone." },
];

export default function PlatePage() {
  return (
    <div className="tech">
      <TechHero
        title="Plate"
        lead="A food journal that asks how a meal made you feel. Take a photo, pick the dish, tap a feeling, and Plate learns which food helps you focus, recover or slow down."
        note="It is my own project, and I use it on my own phone. These are screens from December 2026."
        actions={
          <>
            <a href={REPOS.plate} className="btn btn-primary">View the code</a>
            <a href="#match" className="btn btn-secondary">See the matching</a>
          </>
        }
      >
        <div className="t-phones tall">
          <Phone priority src="/projects/plate-home.webp" alt="Plate home screen with dish suggestions for focus" w={640} h={1254} />
          <Phone priority src="/projects/plate-week.webp" alt="The weekly edition, with the best-feeling meal of the week" w={640} h={1254} />
        </div>
      </TechHero>

      <Specs
        items={[
          ["408", "Automated tests, all passing"],
          ["0", "Photos sent to a server"],
          ["4", "Campus dining spots"],
          ["2", "Notifications a day at most"],
        ]}
      />

      <section id="match" className="t-section wrap" aria-labelledby="match-h">
        <div className="t-split even">
          <div>
            <h2 id="match-h" className="t-h2">Matching</h2>
            <p>An image model called CLIP runs inside the browser on the phone. It scores the photo against the name of every dish saved for that dining hall.</p>
            <p>CLIP often finds two dishes that look alike. So I multiply its score by how often you have picked each dish, and a new dish always keeps a small chance.</p>
            <pre className="t-code" tabIndex={0} aria-label="The scoring formula">{"P(dish | photo)\n  ~ softmax(similarity / T)\n  x history ^ alpha"}</pre>
            <p>You confirm the dish with a tap. If the model misses part of the plate, you tap that spot on the photo and it ranks only that crop.</p>
          </div>
          <MatchDemo />
        </div>
      </section>

      <section className="t-section wrap" aria-labelledby="screens-h">
        <h2 id="screens-h" className="t-h2">Screens</h2>
        <div className="t-gallery">
          {SCREENS.map((s) => (
            <figure key={s.src}>
              <div className="t-shot">
                <Phone src={s.src} alt={s.alt} w={640} h={s.h} />
              </div>
              <figcaption>{s.cap}</figcaption>
            </figure>
          ))}
        </div>
        <div className="t-edition">
          <Phone src="/projects/plate-edition.webp" alt="The Sunday edition with four pinned plate photos and next week's treat" w={640} h={1254} />
          <div>
            <h3>Every Sunday, Plate writes you an edition</h3>
            <p>It picks your best-feeling meal, one pattern in your week and a treat to look forward to. The pattern uses only where you ate, how it felt and what was new.</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/projects/plate-felt.webp" alt="Felt good: 71 percent, 10 of 14 rated plates" width={513} height={578} loading="lazy" />
          </div>
        </div>
      </section>

      <Problems
        rows={[
          { title: "Phones ran out of memory", what: "The image model was too big for the graphics chip on a phone.", fix: "Phones run a compressed version on the main processor. Laptops use the graphics chip when they can." },
          { title: "Label photos are messy", what: "Text from a nutrition label comes back as “Calor1es” or “Prote in”.", fix: "My parser repairs the usual mistakes first. If it still cannot find the calories, the app asks one question." },
          { title: "Reminders get annoying", what: "I wanted a journal I would keep using, so it had to stay out of the way.", fix: "Plate sends two notifications a day at most and none between 9 pm and 8 am. A skipped plate never counts against you." },
        ]}
        limits={[
          "It does not filter dishes by diet or allergy yet, and the profile screen says so.",
          "It can only match a dish that has already been saved for that dining hall.",
          "Sharing with friends is planned for spring.",
        ]}
      />

      <section className="t-section last wrap" aria-labelledby="stack-h">
        <h2 id="stack-h" className="t-h2">Stack</h2>
        <Facts
          lead
          rows={[
            ["App", "Next.js, React and TypeScript, installed from the browser"],
            ["Image matching", "CLIP through Transformers.js, in a web worker"],
            ["Label reading", "Tesseract.js and my own parser"],
            ["Data", "Supabase for meals, on-device storage for photos"],
            ["Tests", "Vitest, 408 tests in 36 files"],
          ]}
        />
      </section>
      <TechEnd />
    </div>
  );
}
