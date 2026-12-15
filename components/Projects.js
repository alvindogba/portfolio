import Image from "next/image";
import { projects } from "@/lib/content";
import Reveal from "./Reveal";
import Curve from "./Curve";

export default function Projects() {
  return (
    <section id="work" className="relative wave-valley bg-ink-base py-10 md:py-14 lg:py-[72px]">
      <Curve variant="valley" />
      <div className="container">
        <Reveal>
          <p className="eyebrow">selected work</p>
          <h2 className="section-title">Systems, not screenshots.</h2>
          <p className="lead mt-3">
            Three platforms in production — built and led, end to end.
          </p>
        </Reveal>

        <div className="mt-[18px] md:mt-6 lg:mt-9">
          {projects.map((p, idx) => (
            <Reveal key={p.id} delay={idx * 80}>
              <article className="group grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8 lg:gap-[52px] items-center py-7 md:py-10 lg:py-[52px] border-t border-ink-line first:border-t-0">
                <div
                  className={`relative aspect-[4/3] bg-ink-raised border border-ink-line rounded-[8px] overflow-hidden ${
                    idx % 2 !== 0 ? "md:order-2" : ""
                  }`}
                >
                  <Image
                    src={p.image}
                    alt={`${p.title} — ${p.kind}`}
                    fill
                    className="object-cover transition-transform duration-[550ms] ease-site group-hover:scale-[1.035]"
                  />
                </div>

                <div>
                  <p className="text-paper-faint text-fluid-sm">{p.kind}</p>
                  <h3 className="text-fluid-2xl font-space font-bold tracking-tight leading-none mb-[6px]">
                    {p.title}
                  </h3>
                  <p className="mono mt-1">
                    {p.id} · {p.index}
                  </p>

                  <p className="text-fluid-base text-paper-dim mt-4 mb-4">{p.summary}</p>
                  <p className="text-fluid-sm text-paper-dim mb-4">
                    Role: <strong className="text-paper font-[500]">{p.role}</strong>
                  </p>

                  {p.metrics.length > 0 && (
                    <div className="flex flex-wrap gap-[10px] my-[18px]">
                      {p.metrics.map(([key, val]) => (
                        <div
                          key={key}
                          className="bg-ink-raised border border-ink-line rounded-[6px] p-[10px_14px]"
                        >
                          <div className="font-space font-bold text-fluid-lg">{val}</div>
                          <div className="text-fluid-xs text-paper-faint">{key}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  <p className="font-mono text-fluid-xs text-paper-faint tracking-[0.02em]">
                    {p.stack.join("  ·  ")}
                  </p>

                  {p.link && (
                    <a
                      className="inline-block mt-4 text-fluid-sm text-accent border-b border-transparent transition-[border-color] duration-[180ms] ease-site hover:border-accent"
                      href={p.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Visit project →
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
