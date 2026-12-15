import { profile } from "@/lib/content";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="py-8 bg-ink-base">
      <div className="container flex justify-between items-center gap-5 flex-wrap">
        <span className="mono">
          © {year} {profile.name} · Built with Next.js
        </span>
        <nav className="flex gap-6">
          <a
            className="text-fluid-sm text-paper-dim transition-colors duration-[180ms] ease-site hover:text-accent"
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            className="text-fluid-sm text-paper-dim transition-colors duration-[180ms] ease-site hover:text-accent"
            href={profile.links.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="text-fluid-sm text-paper-dim transition-colors duration-[180ms] ease-site hover:text-accent"
            href={profile.links.resume}
          >
            Résumé
          </a>
        </nav>
      </div>
    </footer>
  );
}
