import { about } from "@/lib/content";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="bg-tone-raised py-10 md:py-14 lg:py-[72px]">
     
      <div className="container">
        <Reveal>
          <h2 className="section-title mb-7">Self-taught. Production-proven.</h2>
          <div className="max-w-[62ch]">
            {about.paragraphs.map((p, i) => (
              <p
                key={i}
                className={`text-fluid-lg ${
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
