import Link from "next/link";
import React from "react";
import Annotation from "@/components/base/Annotation";
import { track, type Origin } from "@/components/analytics/track";
import type { ProjectView } from "@/content/projects/load";
import { contextClasses } from "./contextClasses";
import ProjectCover from "./ProjectCover";
import ProjectLinks from "./ProjectLinks";

const MAX_TECHNOLOGIES = 5;

export const visibilityNotes: Partial<Record<ProjectView["visibility"], string>> = {
  confidential: "Projet confidentiel",
  "not-public": "Projet non public",
};

const technologyLine = (project: ProjectView, max = MAX_TECHNOLOGIES) => {
  const shown = project.technologies.slice(0, max).map((technology) => technology.name);
  const more = project.technologies.length - shown.length;
  return `${shown.join(", ")}${more > 0 ? `, +${more}` : ""}`;
};

export const ContextChip: React.FC<{ project: ProjectView }> = ({ project }) => (
  <span className={`rounded px-1.5 py-0.5 text-sm font-medium ${contextClasses[project.context]}`}>
    {project.contextLabel}
  </span>
);

// Spec 003: every way into a project page counts one « projet-ouvert » with its origin.
// ProjectCard and ProjectFeature are used on the home page, ProjectEntry on /projects.
const opened = (project: ProjectView, origin: Origin) => () =>
  track({ name: "projet-ouvert", projet: project.id, origine: origin });

const TitleLink: React.FC<{ project: ProjectView; origin: Origin; className?: string }> = ({
  project,
  origin,
  className = "",
}) => (
  <Link
    href={`/projects/${project.id}`}
    onClick={opened(project, origin)}
    className={`decoration-ink decoration-2 underline-offset-4 hover:text-ink hover:underline ${className}`}
  >
    {project.title}
  </Link>
);

// The cover is a duplicate link for the pointer: out of the tab order and of screen readers.
const CoverLink: React.FC<{ project: ProjectView; origin: Origin; sizes: string; preload?: boolean }> = ({
  project,
  origin,
  sizes,
  preload,
}) => (
  <Link
    href={`/projects/${project.id}`}
    onClick={opened(project, origin)}
    tabIndex={-1}
    aria-hidden="true"
    className="block"
  >
    {/* Lists show one handwritten note at most: the sketch note stays on the project page. */}
    <ProjectCover
      cover={project.cover}
      title={project.title}
      sizes={sizes}
      preload={preload}
      showAnnotation={false}
    />
  </Link>
);

type CardProps = {
  project: ProjectView;
  sizes?: string;
  headingLevel?: "h2" | "h3";
};

// Small card (spec 004, FR-011): the visual only when there is one, so a project without
// capture or validated sketch never shows an empty frame; links grouped at the bottom.
export const ProjectCard: React.FC<CardProps> = ({
  project,
  sizes = "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw",
  headingLevel: Heading = "h3",
}) => {
  const note = visibilityNotes[project.visibility];
  return (
    <article className="flex flex-col gap-3">
      {project.hasVisual && <CoverLink project={project} origin="accueil" sizes={sizes} />}
      <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
        <ContextChip project={project} />
        <span className="text-pencil">{project.periodLabel}</span>
      </p>
      <Heading className="text-lg font-bold leading-snug text-balance">
        <TitleLink project={project} origin="accueil" />
      </Heading>
      <p className="text-pencil">{project.summary}</p>
      <p className="text-sm text-pencil">
        <span className="sr-only">Technologies : </span>
        {technologyLine(project)}
      </p>
      <div>
        {note && <p className="text-sm italic text-pencil">{note}</p>}
        <ProjectLinks projectId={project.id} links={project.links} title={project.title} />
      </div>
    </article>
  );
};

// Lead project of the home page (spec 004, point 2 of the review): text and visual side
// by side, the margin carries the frame, the period and the featured note.
export const ProjectFeature: React.FC<{ project: ProjectView }> = ({ project }) => {
  const note = visibilityNotes[project.visibility];
  return (
    <article className="grid items-start gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]">
      <div className="space-y-4">
        <h3 className="text-xl font-bold leading-tight text-balance md:text-2xl">
          <TitleLink project={project} origin="accueil" />
        </h3>
        <p className="max-w-[60ch] text-lg">{project.summary}</p>
        <p className="max-w-[60ch] text-pencil">
          <span className="font-bold text-graphite">Mon rôle : </span>
          {project.role}
        </p>
        <p className="text-sm text-pencil">
          <span className="sr-only">Technologies : </span>
          {technologyLine(project, 8)}
        </p>
        {note && <p className="text-sm italic text-pencil">{note}</p>}
        <div className="flex flex-wrap items-center gap-x-5">
          <Link
            href={`/projects/${project.id}`}
            onClick={opened(project, "accueil")}
            className="inline-flex min-h-11 items-center text-sm font-bold text-ink underline decoration-rule decoration-2 underline-offset-4 hover:decoration-ink"
          >
            Lire l&apos;étude de cas<span className="sr-only"> de {project.title}</span>
          </Link>
          <ProjectLinks projectId={project.id} links={project.links} title={project.title} />
        </div>
      </div>
      {project.hasVisual && (
        <CoverLink project={project} origin="accueil" sizes="(min-width: 1280px) 416px, 100vw" />
      )}
    </article>
  );
};

// Margin content of a project entry: frame, period and, for the lead project, its note.
export const ProjectMargin: React.FC<{ project: ProjectView; withNote?: boolean }> = ({
  project,
  withNote = false,
}) => (
  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 lg:flex-col lg:items-end">
    <ContextChip project={project} />
    <span>{project.periodLabel}</span>
    {withNote && project.featuredNote && (
      <Annotation className="mt-2 max-w-[11rem] lg:max-w-[9rem]">{project.featuredNote}</Annotation>
    )}
  </div>
);

// Notebook entry for the projects page (spec 004, point 4 of the review): one ruled line
// per project; a small visual on the right only when there is one.
export const ProjectEntry: React.FC<{ project: ProjectView; compact?: boolean }> = ({
  project,
  compact = false,
}) => {
  const note = visibilityNotes[project.visibility];
  return (
    <article
      className={`grid items-start gap-x-8 gap-y-4 ${
        project.hasVisual ? "sm:grid-cols-[minmax(0,1fr)_minmax(0,14rem)]" : ""
      }`}
    >
      <div className="space-y-2">
        <h3 className={`font-bold leading-snug text-balance ${compact ? "text-base" : "text-lg"}`}>
          <TitleLink project={project} origin="projets" />
        </h3>
        <p className="max-w-[65ch] text-pencil">{project.summary}</p>
        <p className="text-sm text-pencil">
          <span className="sr-only">Technologies : </span>
          {technologyLine(project, 8)}
        </p>
        {note && <p className="text-sm italic text-pencil">{note}</p>}
        <ProjectLinks projectId={project.id} links={project.links} title={project.title} />
      </div>
      {project.hasVisual && (
        <CoverLink project={project} origin="projets" sizes="(min-width: 640px) 224px, 100vw" />
      )}
    </article>
  );
};

export default ProjectCard;
