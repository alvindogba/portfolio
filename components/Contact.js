import { profile } from "@/lib/content";
import Reveal from "./Reveal";
import Curve from "./Curve";

export default function Contact() {
  return (
    <section id="contact" className="relative wave-arch bg-tone-raised py-10 md:py-14 lg:py-[72px]">
      <Curve variant="arch" />
      <div className="container">
        <Reveal>
          <p className="eyebrow">contact</p>
          <h2 className="text-[30px] md:text-[44px] lg:text-[56px] font-space font-bold tracking-tight leading-none">
            Let&rsquo;s build something that ships.
          </h2>
          <p className="lead mt-4">
            Open to full-stack roles and serious freelance work. The fastest way to reach me is email.
          </p>
          <a
            className="inline-block mt-[18px] font-space font-bold text-[20px] md:text-[26px] lg:text-[30px] text-accent border-b border-transparent transition-[border-color] duration-200 ease-site hover:border-accent"
            href={`mailto:${profile.email}`}
          >
            {profile.email}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
