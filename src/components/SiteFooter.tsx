import HuntCounter from "./HuntCounter";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>© 2026 Hande Naz Kavas. Designed and built in Next.js.</p>
      <HuntCounter icon="/mouse.png" />
      <p>
        <a href="https://github.com/hande-nk/Hande-Naz-Kavas-Portfolio">Source on GitHub</a>
      </p>
    </footer>
  );
}
