import React from "react";

type AnnotationProps = {
  children: string;
  /** A purely decorative note is hidden from screen readers; an informative one is read. */
  decorative?: boolean;
  className?: string;
};

// Handwritten note (spec 004, FR-020). Rule: at most one annotation per screen, and only
// when it tells something (for example the key step of a sketch).
const Annotation: React.FC<AnnotationProps> = ({ children, decorative = false, className = "" }) => (
  <p
    aria-hidden={decorative || undefined}
    className={`font-hand text-lg leading-snug text-ink -rotate-1 ${className}`}
  >
    {children}
  </p>
);

export default Annotation;
