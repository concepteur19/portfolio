import React from "react";
import type { ProjectView } from "@/content/projects/load";
import { contextClasses } from "./contextClasses";
import { visibilityNotes } from "./ProjectCard";
import ProjectLinks from "./ProjectLinks";

// Key facts of a project page (spec 004, FR-008): role, period, frame, technologies and
// links, in a panel that stays in view on wide screens.
const ProjectFacts: React.FC<{ project: ProjectView }> = ({ project }) => {
  const note = visibilityNotes[project.visibility];
  return (
    <aside
      aria-labelledby="project-facts"
      className="space-y-5 rounded-md border border-rule p-5 xl:sticky xl:top-6"
    >
      <h2 id="project-facts" className="text-lg font-bold">
        En bref
      </h2>
      <dl className="space-y-4">
        <div className="space-y-1">
          <dt className="text-sm text-pencil">Rôle</dt>
          <dd>{project.role}</dd>
        </div>
        <div className="space-y-1">
          <dt className="text-sm text-pencil">Période</dt>
          <dd>{project.periodLabel}</dd>
        </div>
        <div className="space-y-1">
          <dt className="text-sm text-pencil">Cadre</dt>
          <dd className="flex flex-wrap items-center gap-2">
            <span className={`rounded px-1.5 py-0.5 text-sm font-medium ${contextClasses[project.context]}`}>
              {project.contextLabel}
            </span>
            {project.organization && <span>{project.organization}</span>}
          </dd>
        </div>
        <div className="space-y-1">
          <dt className="text-sm text-pencil">Technologies</dt>
          <dd>{project.technologies.map((technology) => technology.name).join(", ")}</dd>
        </div>
      </dl>
      {note && <p className="text-sm italic text-pencil">{note}</p>}
      <ProjectLinks projectId={project.id} links={project.links} title={project.title} />
    </aside>
  );
};

export default ProjectFacts;
