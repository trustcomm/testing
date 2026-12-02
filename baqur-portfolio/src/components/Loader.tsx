"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { preloadFrames, onFrameProgress, FRAME_COUNT } from "@/lib/sequence";
import { getLenis, markReady, prefersReducedMotion } from "@/lib/scroll";

const MIN_MS = 1100;
const MAX_MS = 9000;

export default function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const started = performance.now();
    const shown = { v: 0 };
    let target = 0;
    let finished = false;
    document.documentElement.classList.add("is-loading");
    getLenis()?.stop();

    const render = () => {
      if (num.current) num.current.textContent = String(Math.round(shown.v)).padStart(3, "0");
      if (bar.current) bar.current.style.transform = `scaleX(${shown.v / 100})`;
    };
    const off = onFrameProgress((p) => {
      target = p * 100;
      gsap.to(shown, { v: target, duration: 0.5, ease: "power2.out", onUpdate: render, overwrite: true });
    });

    const exit = () => {
      if (finished) return;
      finished = true;
      const reduce = prefersReducedMotion();
      const tl = gsap.timeline({
        onComplete: () => {
          el.style.display = "none";
          document.documentElement.classList.remove("is-loading");
          getLenis()?.start();
        },
      });
      tl.to(shown, { v: 100, duration: 0.35, ease: "power2.out", onUpdate: render })
        .to(".loader__row", { yPercent: -120, opacity: 0, duration: 0.6, ease: "power3.in", stagger: 0.05 }, "+=0.1")
        .to(el, { clipPath: "inset(0 0 100% 0)", duration: reduce ? 0.01 : 1.05, ease: "expo.inOut" }, "-=0.2")
        .add(markReady, "-=0.55");
    };

    const wait = Math.max(0, MIN_MS - (performance.now() - started));
    preloadFrames().then(() => setTimeout(exit, wait));
    const safety = setTimeout(exit, MAX_MS);
    return () => {
      off();
      clearTimeout(safety);
    };
  }, []);

  return (
    <div className="loader" ref={root} role="status" aria-label="Loading">
      <div className="loader__row loader__top mono">
        <span>baqur.in</span>
        <span>Loading {FRAME_COUNT} frames</span>
      </div>
      <div className="loader__row loader__bottom">
        <span className="loader__label serif">Products, and the films that launch them.</span>
        <span className="loader__num" ref={num}>
          000
        </span>
      </div>
      <div className="loader__bar" ref={bar} />
    </div>
  );
}
