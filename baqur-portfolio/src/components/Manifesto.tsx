"use client";
import { useEffect, useRef } from "react";
import { gsap, SplitText } from "@/lib/gsap";

// The statement reads itself in: each word brightens as it scrolls past.
export default function Manifesto() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia();
    let split: SplitText | null = null;
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      split = SplitText.create(root.current!.querySelector(".manifesto__text")!, { type: "words", wordsClass: "word" });
      gsap.fromTo(
        split.words,
        { opacity: 0.12 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 65%", scrub: true },
        },
      );
      return () => split?.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="manifesto section" ref={root} aria-labelledby="manifesto-label">
      <p className="eyebrow mono" id="manifesto-label">
        ( Manifesto )
      </p>
      <p className="manifesto__text">
        Most launches arrive as a slideshow and a hope. I ship the software <em className="serif">and</em> the story
        together: the app that does the job, and the thirty-second film that makes people get it. Every frame I make is
        code. <em className="serif">Same input, same pixels,</em> rendered whenever the product changes.
      </p>
    </section>
  );
}
