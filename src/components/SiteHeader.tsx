"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Clocks from "./Clocks";
import ResumeButton from "./ResumeButton";

/** Sticky header. On the home page the red line follows the section on screen. */
type NavItem = { href: string; label: string; id: string };
type Props = { nav: NavItem[]; brand: string; homeHref: string; pdf: string; cvHref: string };

const PAGES = ["cv", "arts", "projects", "resume", "photography", "audia"];

export default function SiteHeader({ nav, brand, homeHref, pdf, cvHref }: Props) {
  const path = usePathname() || "/";
  const seg = (id: string) => new RegExp(`/${id}(/|$)`).test(path);
  const home = !PAGES.some(seg);
  const front = path === "/"; // her name is the headline there, so the header leaves it out
  const tech = seg("projects");
  const [section, setSection] = useState<string>("work");
  // the menu belongs to the page it was opened on, so it closes itself after navigation
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;

  useEffect(() => {
    if (!home) return;
    const ids = nav.filter((n) => n.href.includes("#")).map((n) => n.id);
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setSection(vis[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [home, nav]);

  const current = (id: string) => {
    if (home) return id === section;
    if (id === "cv") return seg("cv") || seg("resume");
    if (id === "arts") return seg("arts") || seg("photography");
    return seg(id);
  };

  return (
    <header className={`site-header${open ? " open" : ""}${front ? " front" : ""}`}>
      <Link href={homeHref} className="brand" aria-label="Hande Naz Kavas, home">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={brand} alt="" width={24} height={24} />
        <span>Hande Naz Kavas</span>
      </Link>
      <button
        type="button"
        className="menu-btn"
        aria-expanded={open}
        aria-controls="site-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpenOn(open ? null : path)}
      >
        <svg width="20" height="14" viewBox="0 0 20 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          {open ? <path d="M4 1l12 12M16 1L4 13" /> : <path d="M1 1h18M1 7h18M1 13h18" />}
        </svg>
      </button>
      <nav id="site-nav" className="nav" aria-label="Main">
        {nav.map((n) => (
          <Link key={n.id} href={n.href} aria-current={current(n.id) ? (n.href.includes("#") ? "true" : "page") : undefined}>
            {n.label}
          </Link>
        ))}
      </nav>
      <div className="header-end">
        {!tech && <Clocks />}
        {!front && <ResumeButton label="Resume" className={`btn ${tech ? "btn-secondary" : "btn-primary"} btn-sm`} pdf={pdf} cvHref={cvHref} />}
      </div>
    </header>
  );
}
