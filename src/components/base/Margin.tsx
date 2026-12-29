import React from "react";

type MarginProps = {
  /** What a notebook margin carries: a period, a place, a short note. */
  margin?: React.ReactNode;
  children: React.ReactNode;
  as?: "section" | "div" | "li";
  className?: string;
  /** Drop the margin column from 1280 px up, for a block set in a side column. */
  collapseXl?: boolean;
  "aria-labelledby"?: string;
};

// "Margin + content" row of the notebook layout (spec 004, research R6). At 1024 px and
// up the margin is the left column, and the page wrapper (.notebook) draws one continuous
// red rule on its edge; below, the margin note sits above the block after a short stroke.
const Margin: React.FC<MarginProps> = ({
  margin,
  children,
  as: Tag = "div",
  className = "",
  collapseXl = false,
  "aria-labelledby": labelledBy,
}) => (
  <Tag
    aria-labelledby={labelledBy}
    className={`grid gap-y-2 lg:grid-cols-[10rem_minmax(0,1fr)] ${collapseXl ? "xl:grid-cols-1" : ""} ${className}`}
  >
    <div
      className={`text-sm text-pencil lg:pr-5 lg:text-right ${
        margin ? "" : "max-lg:hidden"
      } ${collapseXl ? "xl:hidden" : ""}`}
    >
      <span
        aria-hidden="true"
        className="mb-2 block h-0.5 w-8 bg-margin lg:hidden"
      />
      {margin}
    </div>
    <div className={`min-w-0 lg:pl-10 ${collapseXl ? "xl:pl-0" : ""}`}>{children}</div>
  </Tag>
);

export default Margin;
