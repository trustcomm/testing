"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { PROCESS } from "@/lib/site";

// Desktop: the four steps scroll sideways while the section is pinned.
export default function Process() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 900px)", () => {
      const el = track.current!;
      const distance = () => el.scrollWidth - window.innerWidth;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
      tl.to(el, { x: () => -distance(), ease: "none" }, 0).fromTo(
        ".process__progress span",
        { scaleX: 0 },
        { scaleX: 1, ease: "none" },
        0,
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="process" id="process" ref={root} aria-labelledby="process-title">
      <div className="process__track" ref={track}>
        <div className="process__intro">
          <p className="eyebrow mono">( Process )</p>
          <h2 id="process-title" className="display">
            A film, <em className="serif">made in code.</em>
          </h2>
          <p className="process__note">
            No timeline editor. The script, the voice and the motion are files, so a launch film can be re-rendered for a new
            price, a new language or a new product in minutes.
          </p>
        </div>
        {PROCESS.map((s) => (
          <article className="step" key={s.step}>
            <p className="step__num">{s.step}</p>
            <h3 className="step__title">{s.title}</h3>
            <p className="step__body">{s.body}</p>
            <pre className="step__code mono">
              <code>{s.code}</code>
            </pre>
          </article>
        ))}
      </div>
      <div className="process__progress" aria-hidden="true">
        <span />
      </div>
    </section>
  );
}
