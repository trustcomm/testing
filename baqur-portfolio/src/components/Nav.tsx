"use client";
import { EMAIL } from "@/lib/site";
import { scrollToTarget } from "@/lib/scroll";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollToTarget(href === "#top" ? 0 : href);
    history.replaceState(null, "", href);
  };
  return (
    <header className="nav">
      <a href="#top" className="nav__logo" onClick={(e) => go(e, "#top")} aria-label="Back to top">
        BAQUR<span className="nav__dot">.</span>
      </a>
      <nav className="nav__links" aria-label="Sections">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)}>
            {l.label}
          </a>
        ))}
      </nav>
      <a className="nav__cta" href={`mailto:${EMAIL}`} data-cursor="Email">
        <span className="nav__pulse" aria-hidden="true" />
        Email me
      </a>
    </header>
  );
}
