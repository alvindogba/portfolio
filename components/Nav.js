import { profile } from "@/lib/content";

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 bg-[rgba(11,12,14,0.86)] backdrop-blur-[3px] backdrop-saturate-[120%] border-b border-ink-line">
      <div className="container flex items-center justify-between min-h-[58px]">
        <a href="#top" className="font-space font-bold text-fluid-base tracking-[-0.01em]">
          {profile.name}
        </a>
        <nav className="flex gap-[26px] max-sm:gap-[14px]">
          <a href="#work"    className="text-fluid-sm text-paper-dim transition-colors duration-[180ms] ease-site hover:text-paper">Work</a>
          <a href="#about"   className="text-fluid-sm text-paper-dim transition-colors duration-[180ms] ease-site hover:text-paper">About</a>
          <a href="#contact" className="text-fluid-sm text-paper-dim transition-colors duration-[180ms] ease-site hover:text-paper">Contact</a>
        </nav>
      </div>
    </header>
  );
}
