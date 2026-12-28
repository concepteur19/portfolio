import React from "react";

type MarginProps = {
  /** What a notebook margin carries: a period, a place, a short note. */
  margin?: React.ReactNode;
  children: React.ReactNode;
  as?: "section" | "div" | "li";
  className?: string;
  "aria-labelledby"?: string;
};

// "Margin + content" row of the notebook layout (spec 004, research R6). At 1024 px and
// up the margin is a left column behind the red rule; below, it sits above the block in
// small type and the rule becomes a short horizontal stroke.
const Margin: React.FC<MarginProps> = ({
  margin,
  children,
  as: Tag = "div",
  className = "",
  "aria-labelledby": labelledBy,
}) => (
  <Tag
    aria-labelledby={labelledBy}
    className={`grid gap-y-2 lg:grid-cols-[10rem_minmax(0,1fr)] ${className}`}
  >
    <div
      className={`text-sm text-pencil lg:border-r-2 lg:border-margin lg:pr-5 lg:text-right ${
        margin ? "" : "max-lg:hidden"
      }`}
    >
      <span
        aria-hidden="true"
        className="mb-2 block h-0.5 w-8 bg-margin lg:hidden"
      />
      {margin}
    </div>
    <div className="min-w-0 lg:pl-8">{children}</div>
  </Tag>
);

export default Margin;
