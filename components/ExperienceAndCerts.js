import { experience, certifications } from "@/lib/content";
import Reveal from "./Reveal";
import Curve from "./Curve";

export default function ExperienceAndCerts() {
  return (
    <section id="experience" className="relative wave-valley bg-ink-base py-10 md:py-14 lg:py-[72px] ">
      <Curve variant="valley" />
      <div className="container grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-8 md:gap-10 lg:gap-[60px]">
        <Reveal>
          <div>
            <p className="eyebrow">experience</p>
            {experience.map((x) => (
              <div
                key={x.role}
                className="border-t border-ink-line pt-5 mt-5 first:border-t-0 first:mt-0 first:pt-0"
              >
                <div className="flex justify-between items-baseline gap-4 flex-wrap">
                  <div>
                    <div className="font-space font-bold text-fluid-lg">{x.role}</div>
                    <div className="text-paper-dim text-fluid-sm mt-[2px]">{x.org}</div>
                  </div>
                  <div className="font-mono text-fluid-xs text-paper-faint whitespace-nowrap">
                    {x.period}
                  </div>
                </div>
                <ul className="list-none m-0 p-0 mt-[14px]">
                  {x.points.map((pt, i) => (
                    <li
                      key={i}
                      className="relative pl-[18px] text-paper-dim text-fluid-sm mb-2 before:content-[''] before:absolute before:left-0 before:top-[11px] before:w-[6px] before:h-px before:bg-accent"
                    >
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div>
            <p className="eyebrow">certifications</p>
            {certifications.map(([name, detail]) => (
              <div
                key={name}
                className="border-t border-ink-line py-[15px] first:border-t-0 first:pt-0"
              >
                <div className="font-[500] text-fluid-sm">{name}</div>
                <div className="text-paper-faint text-fluid-sm">{detail}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
