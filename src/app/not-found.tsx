import Link from "next/link";
import Sticker from "@/components/Sticker";
import Hidden from "@/components/Hidden";

export default function NotFound() {
  return (
    <section className="lost wrap" aria-labelledby="lost-h">
      <h1 id="lost-h" className="bd">
        404
      </h1>
      <p style={{ margin: "0 0 32px", maxWidth: "28em", fontSize: 20 }} className="muted pretty">
        This page is not here. He is still reaching for it.
      </p>
      <p className="cta-row">
        <Link href="/" className="btn btn-primary">
          Back to the main page
        </Link>
      </p>
      <Sticker src="/people/long-arm.webp" width={170} style={{ right: "12%", bottom: -40 }} />
      <Hidden id="lost" src="/people/falling-grid-1.webp" width={32} rotate={-8} style={{ right: "4%", top: 60 }} />
    </section>
  );
}
