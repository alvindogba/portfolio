import { about } from "@/lib/content";
import Reveal from "./Reveal";
import Curve from "./Curve";

export default function About() {
  return (
    <section id="about" className="relative wave-arch bg-tone-raised py-10 md:py-14 lg:py-[72px] mb-6">
      <Curve variant="arch" />
      <div className="container">
        <Reveal>
          <p className="eyebrow">about</p>
          <h2 className="section-title mt-2 mb-7">Self-taught. Production-proven.</h2>
          <div className="max-w-[62ch]">
            {about.paragraphs.map((p, i) => (
              <p
                key={i}
                className={`text-[17px] md:text-[19px] lg:text-[21px] ${
                  i === 0 ? "text-paper" : "text-paper-dim mt-[1.3em]"
                }`}
              >
                {p}
              </p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
