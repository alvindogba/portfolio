import Image from "next/image";
import { projects } from "@/lib/content";
import Reveal from "./Reveal";

export default function Projects() {
  return (
    <section id="work" className="bg-ink-base py-10 md:py-14 lg:py-[72px]">
      <div className="container">
        <Reveal>
          <h2 className="section-title">Systems, not screenshots.</h2>
          <p className="lead mt-3">
            Three platforms in production — built and led, end to end.
          </p>
        </Reveal>

        <div className="mt-[18px] md:mt-6 lg:mt-9">
          {projects.map((p, idx) => {
            const frame = `relative block aspect-[4/3] bg-ink-raised border border-ink-line rounded-[8px] overflow-hidden ${
              idx % 2 !== 0 ? "md:order-2" : ""
            }`;
            const screenshot = (
              <Image
                src={p.image}
                alt={`${p.title} — ${p.kind}`}
                fill
                className="object-cover transition-transform duration-[550ms] ease-site group-hover:scale-[1.035]"
              />
            );

            return (
              <Reveal key={p.id} delay={idx * 80}>
                <article className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8 lg:gap-[52px] items-center py-7 md:py-10 lg:py-[52px] border-t border-ink-line first:border-t-0">
                  {/* The screenshot is the link. On hover or keyboard focus a
                      full-width panel slides up from the bottom edge to cover
                      the lower 45%. Touch screens can't hover, so there the
                      panel is always shown; reduced motion skips the slide. */}
                  {p.link ? (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Visit ${p.title} (opens in a new tab)`}
                      className={`group ${frame}`}
                    >
                      {screenshot}
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[45%] flex items-center justify-center border-t-2 border-accent bg-[rgba(11,12,14,0.86)] backdrop-blur-[3px] text-fluid-lg font-semibold text-paper translate-y-full transition-transform duration-[400ms] ease-site group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none [@media(hover:none)]:translate-y-0"
                      >
                        Visit {p.title}
                      </span>
                    </a>
                  ) : (
                    <div className={frame}>{screenshot}</div>
                  )}

                  <div>
                    <p className="text-paper-faint text-fluid-sm">{p.kind}</p>
                    <h3 className="text-fluid-2xl mb-[6px]">
                      {p.title}
                    </h3>
                    <p className="meta mt-1">
                      {p.index}
                    </p>

                    <p className="text-fluid-base text-paper-dim mt-4 mb-4">{p.summary}</p>
                    <p className="text-fluid-sm text-paper-dim mb-4">
                      Role: <strong className="text-paper font-semibold">{p.role}</strong>
                    </p>

                    {p.metrics.length > 0 && (
                      <div className="flex flex-wrap gap-[10px] my-[18px]">
                        {p.metrics.map(([key, val]) => (
                          <div
                            key={key}
                            className="bg-ink-raised border border-ink-line rounded-[6px] p-[10px_14px]"
                          >
                            <div className="font-bold text-fluid-lg tabular-nums">{val}</div>
                            <div className="text-fluid-xs text-paper-faint">{key}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    <p className="text-fluid-sm text-paper-faint">
                      {p.stack.join(", ")}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
