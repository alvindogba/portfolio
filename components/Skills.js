import { skills } from "@/lib/content";
import Reveal from "./Reveal";
import Curve from "./Curve";

export default function Skills() {
  return (
    <section id="skills" className="relative wave-arch bg-tone-raised py-10 md:py-14 lg:py-[72px]">
      <Curve variant="arch" />
      <div className="container">
        <Reveal>
          <p className="eyebrow">stack</p>
          <h2 className="section-title">What I build with.</h2>
        </Reveal>
        <Reveal>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-px bg-ink-line border border-ink-line rounded-[8px] overflow-hidden mt-[30px]">
            {skills.map(([group, items]) => (
              <div
                key={group}
                className="bg-tone-raised p-[20px_22px] transition-[background,box-shadow] duration-200 ease-site hover:bg-ink-raised hover:shadow-[inset_3px_0_0_var(--accent)]"
              >
                <h3 className="font-mono text-fluid-xs leading-none font-normal tracking-[0.08em] text-accent mb-[11px]">
                  {group}
                </h3>
                <ul className="list-none m-0 p-0">
                  {items.map((it) => (
                    <li key={it} className="text-paper-dim text-fluid-sm py-[3px]">
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
