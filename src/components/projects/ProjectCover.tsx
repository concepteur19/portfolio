import Image from "next/image";
import React from "react";
import Annotation from "@/components/base/Annotation";
import type { ProjectCover as Cover } from "@/content/projects/load";

type ProjectCoverProps = {
  cover: Cover;
  /** Project title, written on the placeholder. */
  title: string;
  sizes: string;
  preload?: boolean;
  fit?: "cover" | "contain";
  /** "small" for Labs entries, which must not take the room of a featured project. */
  size?: "card" | "small";
  /** Hide the sketch annotation where another one already sits on screen (FR-020). */
  showAnnotation?: boolean;
  className?: string;
};

// Main visual of a project (spec 004, FR-006): capture, line sketch shown as a mask over
// the ink colour (research R3), logo, or the project title on ruled paper.
const ProjectCover: React.FC<ProjectCoverProps> = ({
  cover,
  title,
  sizes,
  preload = false,
  fit = "cover",
  size = "card",
  showAnnotation = true,
  className = "",
}) => {
  const frame = `relative overflow-hidden rounded-md border border-rule ${
    size === "small" ? "aspect-[16/9]" : "aspect-[4/3]"
  }`;

  if (cover.kind === "illustration") {
    return (
      <figure className={`space-y-2 ${className}`}>
        <div className={`${frame} ruled p-5`}>
          <div
            role="img"
            aria-label={cover.alt}
            className="sketch h-full w-full"
            style={{ "--sketch": `url(${cover.image.src})` } as React.CSSProperties}
          />
        </div>
        {showAnnotation && cover.annotation && (
          <figcaption>
            <Annotation>{cover.annotation}</Annotation>
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <div className={`${frame} ${cover.kind === "image" ? "" : "ruled"} ${className}`}>
      {cover.kind === "image" && (
        <Image
          src={cover.image}
          alt={cover.alt}
          fill
          sizes={sizes}
          preload={preload}
          placeholder={cover.image.blurDataURL ? "blur" : "empty"}
          className={fit === "contain" ? "object-contain" : "object-cover object-top"}
        />
      )}
      {cover.kind === "logo" && (
        <div className="absolute inset-0 flex items-center justify-center">
          <Image src={cover.logo} alt="" width={64} height={64} className="h-16 w-16 object-contain" />
        </div>
      )}
      {cover.kind === "placeholder" && (
        // The title is already the card heading: the placeholder is decorative.
        <div aria-hidden="true" className="absolute inset-0 flex items-end p-5">
          <span className="border-l-2 border-margin pl-3 text-lg font-bold leading-snug text-pencil">
            {title}
          </span>
        </div>
      )}
    </div>
  );
};

export default ProjectCover;
