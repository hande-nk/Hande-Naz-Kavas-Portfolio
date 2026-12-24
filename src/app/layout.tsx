import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/bodoni-moda/opsz.css";
import "@fontsource/courier-prime/400.css";
import "@fontsource/courier-prime/700.css";
import "./globals.css";
import "./tech.css";
import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SnakeHost from "@/components/Snake";
import Eggs from "@/components/Eggs";
import LoadBar from "@/components/LoadBar";
import { nav, person } from "@/content/site";

const description =
  "Hande Naz Kavas studies computer science at Tufts, leads a 15-person engineering team at JumboCode, and spent last summer as a technology consulting intern at Boston Consulting Group (BCG Platinion).";

export const metadata: Metadata = {
  metadataBase: new URL("https://handenazkavas.com"),
  title: { default: "Hande Naz Kavas", template: "%s, Hande Naz Kavas" },
  description,
  openGraph: {
    title: "Hande Naz Kavas",
    description,
    siteName: "Hande Naz Kavas",
    url: "https://handenazkavas.com",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Hande Naz Kavas, a cut-out portrait on a blue block, with her name" }],
    type: "website",
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export const viewport: Viewport = { themeColor: "#0d0e12", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <LoadBar />
        <SiteHeader nav={nav} brand="/mouse.png" homeHref="/" pdf={person.resumePdf} cvHref="/cv" />
        <main id="main">{children}</main>
        <SiteFooter />
        <SnakeHost />
        <Eggs icon="/mouse_hover.png" />
        <Analytics />
      </body>
    </html>
  );
}
