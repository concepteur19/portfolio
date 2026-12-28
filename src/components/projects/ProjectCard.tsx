import Link from "next/link";
import React from "react";
import type { ProjectView } from "@/content/projects/load";
import { contextClasses } from "./contextClasses";
import ProjectCover from "./ProjectCover";
import ProjectLinks from "./ProjectLinks";

const MAX_TECHNOLOGIES = 5;

export const visibilityNotes: Partial<Record<ProjectView["visibility"], string>> = {
  confidential: "Projet confidentiel",
  "not-public": "Projet non public",
};

type ProjectCardProps = {
  project: ProjectView;
  sizes?: string;
  size?: "card" | "small";
  headingLevel?: "h2" | "h3";
};

// Visual first, then the title, the summary, the frame and period, a few technologies as
// plain text, and the links grouped at the bottom (spec 004, FR-011). No shadow, no motion.
const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  size = "card",
  headingLevel: Heading = "h3",
}) => {
  const href = `/projects/${project.id}`;
  const shown = project.technologies.slice(0, MAX_TECHNOLOGIES).map((technology) => technology.name);
  const more = project.technologies.length - shown.length;
  const note = visibilityNotes[project.visibility];

  return (
    <article className="group flex h-full flex-col gap-3">
      {/* Duplicate link for the pointer: kept out of the tab order and of screen readers. */}
      <Link href={href} tabIndex={-1} aria-hidden="true" className="block">
        <ProjectCover cover={project.cover} title={project.title} sizes={sizes} size={size} />
      </Link>

      <Heading className="text-lg font-bold leading-snug">
        <Link
          href={href}
          className="decoration-ink decoration-2 underline-offset-4 hover:text-ink hover:underline"
        >
          {project.title}
        </Link>
      </Heading>

      <p className="text-pencil">{project.summary}</p>

      <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
        <span className={`rounded px-1.5 py-0.5 font-medium ${contextClasses[project.context]}`}>
          {project.contextLabel}
        </span>
        <span className="text-pencil">{project.periodLabel}</span>
      </p>

      <p className="text-sm text-pencil">
        <span className="sr-only">Technologies : </span>
        {shown.join(", ")}
        {more > 0 && `, +${more}`}
      </p>

      <div className="mt-auto space-y-2 pt-1">
        {note && <p className="text-sm italic text-pencil">{note}</p>}
        <ProjectLinks links={project.links} title={project.title} />
      </div>
    </article>
  );
};

export default ProjectCard;
