import React from "react";
import { heroSketchGroups, heroSketchViewBox } from "./heroSketchPaths";

// Hero sketch (spec 004, research R5): the pitch told in four steps, left to right: the
// need (a checklist), the mini app, the service behind it, and the production follow-up
// (a dashboard). It belongs to the site, not to a project, so it lives here as inline
// SVG. Decorative: the hero text carries the information. Each group draws in turn
// (--step), once; globals.css skips the drawing under reduced motion.
const HeroSketch: React.FC<{ className?: string }> = ({ className = "" }) => (
  <svg
    aria-hidden="true"
    focusable="false"
    viewBox={`0 0 ${heroSketchViewBox.width} ${heroSketchViewBox.height}`}
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`hero-sketch text-ink ${className}`}
  >
    {heroSketchGroups.map((paths, step) => (
      <g key={step} style={{ "--step": step } as React.CSSProperties}>
        {paths.map((d) => (
          <path key={d} d={d} pathLength={1} />
        ))}
      </g>
    ))}
  </svg>
);

export default HeroSketch;
