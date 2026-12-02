"use client";
import { EMAIL, SITE } from "@/lib/site";
import { scrollToTarget } from "@/lib/scroll";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__row mono">
        <span>© 2026 {SITE.name}</span>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <span>Portrait sequence generated with Google Veo</span>
        <button type="button" onClick={() => scrollToTarget(0)} data-cursor="Top">
          Back to top ↑
        </button>
      </div>
      <p className="footer__mark" aria-hidden="true">
        BAQUR
      </p>
    </footer>
  );
}
