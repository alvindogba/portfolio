import { profile } from "@/lib/content";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="bg-tone-raised py-10 md:py-14 lg:py-[72px]">
     
      <div className="container">
        <Reveal>
          <h2 className="text-fluid-4xl">
            Let&rsquo;s build something that ships.
          </h2>
          <p className="lead mt-4">
            Open to full-stack roles and serious freelance work. The fastest way to reach me is email.
          </p>
          <a
            className="inline-block mt-[18px] font-semibold text-fluid-xl text-accent border-b border-transparent transition-[border-color] duration-200 ease-site hover:border-accent"
            href={`mailto:${profile.email}`}
          >
            {profile.email}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
