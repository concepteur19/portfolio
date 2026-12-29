// The two actions of the site (spec 004): filled ink, and ink outline. Hover only
// underlines the label; no motion.
export const buttonClasses = {
  primary:
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-ink px-5 font-bold text-paper underline-offset-4 hover:underline",
  secondary:
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-md border-2 border-ink px-5 font-bold text-ink underline-offset-4 hover:underline",
};
