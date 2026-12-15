"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { profile } from "@/lib/content";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 0.61, 0.36, 1] },
  },
};

export default function Hero() {
  const reduced = useReducedMotion();

  return (
    <section
      id="top"
      className="relative bg-ink-base pt-10 md:pt-14 lg:pt-[76px] pb-7 md:pb-10 lg:pb-[52px]"
    >
      <div className="container grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 lg:gap-16 items-center">
        {/* Text column — staggered children */}
        <motion.div
          variants={reduced ? undefined : container}
          initial={reduced ? false : "hidden"}
          animate={reduced ? false : "show"}
        >
          <motion.p
            variants={reduced ? undefined : item}
            className="eyebrow"
          >
            {profile.eyebrow}
          </motion.p>

          <motion.h1
            variants={reduced ? undefined : item}
            className="text-[34px] md:text-[48px] lg:text-[62px]"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            variants={reduced ? undefined : item}
            className="lead mt-[18px]"
          >
            {profile.thesis}
          </motion.p>

          <motion.div
            variants={reduced ? undefined : item}
            className="flex gap-[14px] mt-7 flex-wrap"
          >
            <a
              href="#work"
              className="inline-block px-[26px] py-3 bg-accent text-ink-base font-space font-bold text-[15px] rounded-[6px] tracking-[-0.01em] transition-opacity duration-[180ms] ease-site hover:opacity-[0.82]"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="inline-block px-[26px] py-3 border border-ink-line text-paper-dim font-space font-[500] text-[15px] rounded-[6px] transition-[border-color,color] duration-200 ease-site hover:border-paper-dim hover:text-paper"
            >
              Get In Touch
            </a>
          </motion.div>

          <motion.p
            variants={reduced ? undefined : item}
            className="mono mt-5"
          >
            alvindogba.dev — systems in production
          </motion.p>
        </motion.div>

        {/* Hero image — independent entrance, timed to sit within the stagger */}
        <motion.div
          className="relative aspect-[4/5] max-md:aspect-[4/3] bg-ink-raised border rounded-md border-ink-line overflow-hidden"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={reduced ? false : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 0.61, 0.36, 1], delay: 0.2 }}
        >
          <Image
            src={profile.heroImage}
            alt={profile.name}
            fill
            priority
            sizes="(max-width: 760px) 100vw, 50vw"
            style={{ objectFit: "cover", objectPosition: "top top" }}
          />
        </motion.div>
      </div>
    </section>
  );
}
