"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { EMAIL, SITE } from "@/lib/site";
import EmberCanvas from "./EmberCanvas";

function useClock(timeZone: string) {
  const [now, setNow] = useState<string>("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, [timeZone]);
  return now;
}

export default function Contact() {
  const btn = useRef<HTMLAnchorElement>(null);
  const time = useClock(SITE.timeZone);

  // Magnetic button: it leans toward the pointer while the pointer is near.
  useEffect(() => {
    const el = btn.current!;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const near = Math.hypot(dx, dy) < Math.max(r.width, r.height);
      x(near ? dx * 0.25 : 0);
      y(near ? dy * 0.25 : 0);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <EmberCanvas />
      <div className="contact__inner">
        <p className="eyebrow mono">( Contact )</p>
        <h2 id="contact-title" className="contact__title">
          Have a launch coming up?
          <em className="serif">Let&apos;s build the product, and the film.</em>
        </h2>
        <a className="contact__btn" href={`mailto:${EMAIL}`} ref={btn} data-cursor="Write">
          <span>{EMAIL}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 17 17 7M9 7h8v8" />
          </svg>
        </a>
        <p className="contact__meta mono">
          <span>Based in {SITE.location}</span>
          <span suppressHydrationWarning>{time ? `${time} IST` : "IST"}</span>
        </p>
      </div>
    </section>
  );
}
