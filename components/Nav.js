import { profile } from "@/lib/content";

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 bg-[rgba(11,12,14,0.86)] backdrop-blur-[3px] backdrop-saturate-[120%] border-b border-ink-line">
      <div className="container flex items-center justify-between h-[58px]">
        <a href="#top" className="font-space font-bold text-[16px] tracking-[-0.01em]">
          {profile.name}
        </a>
        <nav className="flex gap-[26px] max-sm:gap-[14px]">
          <a href="#work"    className="text-[14px] max-sm:text-[13px] text-paper-dim transition-colors duration-[180ms] ease-site hover:text-paper">Work</a>
          <a href="#about"   className="text-[14px] max-sm:text-[13px] text-paper-dim transition-colors duration-[180ms] ease-site hover:text-paper">About</a>
          <a href="#contact" className="text-[14px] max-sm:text-[13px] text-paper-dim transition-colors duration-[180ms] ease-site hover:text-paper">Contact</a>
        </nav>
      </div>
    </header>
  );
}
