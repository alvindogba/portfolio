"use client";

import { memo, useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

// Just the top edge of each wave — this is the exact line the section's masked
// ::before edge sits on, so the stroke + beam ride the real section boundary.
const edgePaths = {
  arch:   "M0,50 C480,-24 960,-24 1440,50",
  valley: "M0,2  C480,78  960,78  1440,2",
};

function Curve({
  variant = "arch",
  stroke = "#6fa192",     // on-brand border (site --accent)
  beam = "#7ff3e0",       // bright teal energy
  beamCore = "#eafffb",   // near-white hot core
  beamEnabled = true,
}) {
  const reduced = useReducedMotion();
  const uid = useId().replace(/:/g, ""); // unique, valid id prefix (5 curves share one document)
  const edgeD = edgePaths[variant];

  const glowId = `glow-${uid}`;
  const beamGlowId = `beamGlow-${uid}`;
  const showBeam = beamEnabled && !reduced;

  return (
    <motion.div
      aria-hidden="true"
      className="absolute top-0 left-0 w-full leading-none -translate-y-full pointer-events-none z-[2] [will-change:opacity]"
      initial={reduced ? false : { opacity: 0 }}
      whileInView={reduced ? undefined : { opacity: 1 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
    >
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        shapeRendering="geometricPrecision"
        className={`block w-full h-[var(--wave-h)] overflow-visible [transform:translateZ(0)] ${
          reduced ? "" : "curve-breathe"
        }`}
      >
        <defs>
          {/* Soft bloom for the static border. */}
          <filter id={glowId} x="-20%" y="-120%" width="140%" height="340%">
            <feGaussianBlur stdDeviation="2.2" result="b1" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="b2" />
            <feMerge>
              <feMergeNode in="b2" />
              <feMergeNode in="b1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Stronger, wider bloom for the travelling beam. */}
          <filter id={beamGlowId} x="-30%" y="-200%" width="160%" height="500%">
            <feGaussianBlur stdDeviation="3.5" result="g1" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="g2" />
            <feMerge>
              <feMergeNode in="g2" />
              <feMergeNode in="g1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer bloom layer of the border. */}
        <path
          d={edgeD}
          fill="none"
          stroke={stroke}
          strokeWidth="4.5"
          strokeOpacity="0.35"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          filter={`url(#${glowId})`}
        />

        {/* 3. Crisp thin border line. */}
        <path
          d={edgeD}
          fill="none"
          stroke={stroke}
          strokeWidth="2.4"
          strokeOpacity="0.9"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />

        {showBeam && (
          // pathLength=1 normalises dash math so it works at any width/variant.
          <g filter={`url(#${beamGlowId})`}>
            {/* Long faint tail */}
            <path
              className="curve-beam curve-beam--tail"
              d={edgeD}
              pathLength={1}
              fill="none"
              stroke={beam}
              strokeWidth="3"
              strokeOpacity="0.25"
              strokeLinecap="round"
              strokeDasharray="0.26 0.74"
              vectorEffect="non-scaling-stroke"
            />
            {/* Mid body */}
            <path
              className="curve-beam curve-beam--mid"
              d={edgeD}
              pathLength={1}
              fill="none"
              stroke={beam}
              strokeWidth="2"
              strokeOpacity="0.6"
              strokeLinecap="round"
              strokeDasharray="0.12 0.88"
              vectorEffect="non-scaling-stroke"
            />
            {/* Hot leading core */}
            <path
              className="curve-beam curve-beam--core"
              d={edgeD}
              pathLength={1}
              fill="none"
              stroke={beamCore}
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeDasharray="0.04 0.96"
              vectorEffect="non-scaling-stroke"
            />
          </g>
        )}
      </svg>
    </motion.div>
  );
}

export default memo(Curve);
