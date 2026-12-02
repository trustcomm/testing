"use client";
import { useEffect, useRef } from "react";
import { gsap, SplitText } from "@/lib/gsap";
import { FRAME_COUNT, frames, preloadFrames } from "@/lib/sequence";
import { onReady } from "@/lib/scroll";
import { SITE } from "@/lib/site";

// Pinned hero: scrolling through 400vh plays the portrait sequence while three
// text beats hand over to each other.
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const cvs = canvas.current!;
    const ctx = cvs.getContext("2d")!;
    const state = { frame: 0 };
    let drawn = -1;

    const draw = (i: number, force = false) => {
      const img = frames[i];
      if (!img || !img.complete || !img.naturalWidth) return;
      if (i === drawn && !force) return;
      drawn = i;
      const cw = cvs.width;
      const ch = cvs.height;
      const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const w = img.naturalWidth * s;
      const h = img.naturalHeight * s;
      ctx.clearRect(0, 0, cw, ch);
      // Overscan by 2px at the bottom: the source frames end in a light 1px row.
      ctx.drawImage(img, (cw - w) / 2, ch - h + 2, w, h);
      if (counter.current) counter.current.textContent = String(i).padStart(3, "0");
    };
    const resize = () => {
      const r = cvs.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cvs.width = Math.round(r.width * dpr);
      cvs.height = Math.round(r.height * dpr);
      draw(Math.round(state.frame), true);
    };
    preloadFrames().then(resize);
    window.addEventListener("resize", resize);

    const splits: SplitText[] = [];
    const q = gsap.utils.selector(root);
    const intro = [...q(".hero__meta"), ...q(".hero__scroll"), ...q(".hero__frame")];
    const mm = gsap.matchMedia();
    {
      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", reduce: "(prefers-reduced-motion: reduce)" },
        (c) => {
          if (c.conditions?.reduce) {
            gsap.set(q(".hero__beat"), { autoAlpha: 1 });
            state.frame = 30;
            draw(30, true);
            return;
          }
          const lines = (q(".hero__beat .split") as HTMLElement[]).map((el) => {
            const s = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "line" });
            splits.push(s);
            return s;
          });

          // Intro, played once the loader has gone.
          const firstLines = lines.slice(0, 2).flatMap((s) => s.lines);
          gsap.set(firstLines, { yPercent: 110 });
          gsap.set(intro, { autoAlpha: 0, y: 16 });
          gsap.set(cvs, { autoAlpha: 0, scale: 1.08 });
          const stopReady = onReady(() => {
            gsap
              .timeline({ defaults: { ease: "expo.out" } })
              .to(cvs, { autoAlpha: 1, scale: 1, duration: 1.8 }, 0)
              .to(firstLines, { yPercent: 0, duration: 1.3, stagger: 0.08 }, 0.15)
              .to(intro, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08 }, 0.6);
          });

          // Scroll story.
          const beats = q(".hero__beat") as HTMLElement[];
          gsap.set(beats.slice(1), { autoAlpha: 0 });
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.5 },
          });
          tl.to(state, { frame: FRAME_COUNT - 1, duration: 1, onUpdate: () => draw(Math.round(state.frame)) }, 0)
            .to(q(".hero__scroll"), { autoAlpha: 0, duration: 0.06 }, 0.02)
            .to(beats[0], { autoAlpha: 0, y: -40, duration: 0.08 }, 0.24)
            .fromTo(beats[1], { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.08 }, 0.34)
            .to(beats[1], { autoAlpha: 0, y: -40, duration: 0.08 }, 0.6)
            .fromTo(beats[2], { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.08 }, 0.7)
            .to(q(".hero__glow"), { opacity: 0.9, duration: 0.5 }, 0.4);
          return () => stopReady();
        },
      );
    }

    return () => {
      window.removeEventListener("resize", resize);
      splits.forEach((s) => s.revert());
      mm.revert();
    };
  }, []);

  return (
    <section className="hero" id="hero" ref={root} aria-label="Introduction">
      <div className="hero__sticky">
        <div className="hero__glow" aria-hidden="true" />
        <canvas className="hero__canvas" ref={canvas} role="img" aria-label="Portrait of Mohammed Baqur" />
        <div className="hero__copy">
          <p className="hero__meta mono">
            <span>{SITE.role}</span>
            <span>Based in {SITE.location}</span>
          </p>

          <div className="hero__beat">
            <h1 className="hero__title split">Mohammed Baqur</h1>
            <p className="hero__lede split">
              I build products, <em className="serif">and the films that launch them.</em>
            </p>
          </div>

          <div className="hero__beat">
            <p className="hero__kicker mono">( 01 ) The product</p>
            <p className="hero__big">
              Full-stack software that does <em className="serif">one job</em> really well.
            </p>
          </div>

          <div className="hero__beat">
            <p className="hero__kicker mono">( 02 ) The film</p>
            <p className="hero__big">
              Then a launch film, <em className="serif">every frame</em> written in code.
            </p>
          </div>

          <div className="hero__scroll mono" aria-hidden="true">
            <span className="hero__scroll-line" />
            Scroll
          </div>
          <p className="hero__frame mono" aria-hidden="true">
            Frame <span ref={counter}>000</span> / {String(FRAME_COUNT - 1).padStart(3, "0")}
          </p>
        </div>
      </div>
    </section>
  );
}
