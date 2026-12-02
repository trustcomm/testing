import { TOOLS } from "@/lib/site";

function Row({ reverse }: { reverse?: boolean }) {
  const items = [...TOOLS, ...TOOLS];
  return (
    <div className={`marquee${reverse ? " marquee--reverse" : ""}`} aria-hidden="true">
      <div className="marquee__inner">
        {items.map((t, i) => (
          <span key={i} className={i % 2 ? "serif" : undefined}>
            {t}
            <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Toolbox() {
  return (
    <section className="toolbox section" aria-labelledby="toolbox-title">
      <p className="eyebrow mono" id="toolbox-title">
        ( Toolbox )
      </p>
      <p className="sr-only">Tools I use: {TOOLS.join(", ")}.</p>
      <Row />
      <Row reverse />
    </section>
  );
}
