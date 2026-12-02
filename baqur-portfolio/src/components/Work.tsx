"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { PROJECTS, type Project } from "@/lib/site";
import { prefersReducedMotion } from "@/lib/scroll";

function Media({ p }: { p: Project }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current!;
    if (prefersReducedMotion()) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { rootMargin: "20% 0px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <div className={`card__media card__media--${p.orientation}`} data-cursor={p.link ? "Visit" : undefined}>
      <video
        ref={ref}
        src={p.video}
        poster={p.poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={`${p.title}: preview clip`}
      />
    </div>
  );
}

export default function Work() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 900px)", () => {
      const cards = gsap.utils.toArray<HTMLElement>(".card", root.current);
      cards.slice(0, -1).forEach((card, i) => {
        gsap.to(card.querySelector(".card__inner"), {
          scale: 0.9,
          filter: "brightness(0.45)",
          ease: "none",
          scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 12%", scrub: true },
        });
      });
    });
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".work__head .line-in", {
        yPercent: 100,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: { trigger: ".work__head", start: "top 80%" },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="work section" id="work" ref={root} aria-labelledby="work-title">
      <div className="work__head">
        <p className="eyebrow mono">( Selected work ) 2025 to 2026</p>
        <h2 id="work-title" className="display">
          <span className="mask">
            <span className="line-in">Things I built,</span>
          </span>
          <span className="mask">
            <span className="line-in serif">and the films for them.</span>
          </span>
        </h2>
      </div>
      <ol className="work__list">
        {PROJECTS.map((p, i) => (
          <li className="card" key={p.id} style={{ ["--accent" as string]: p.accent, ["--i" as string]: i }}>
            <article className="card__inner">
              <div className="card__text">
                <p className="card__index mono">
                  <span>{p.index}</span>
                  <span>{p.kind}</span>
                </p>
                <h3 className="card__title">{p.title}</h3>
                <p className="card__summary">{p.summary}</p>
                <ul className="card__stack mono" aria-label="Tools">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                {p.link ? (
                  <a className="card__link" href={p.link.href} target="_blank" rel="noreferrer" data-cursor="Visit">
                    {p.link.label}
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M7 17 17 7M9 7h8v8" />
                    </svg>
                  </a>
                ) : (
                  <p className="card__private mono">Internal tool</p>
                )}
              </div>
              {p.link ? (
                <a href={p.link.href} target="_blank" rel="noreferrer" tabIndex={-1} className="card__media-link">
                  <Media p={p} />
                </a>
              ) : (
                <Media p={p} />
              )}
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
