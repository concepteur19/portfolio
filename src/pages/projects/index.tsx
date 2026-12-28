import ProjectCard from "@/components/projects/ProjectCard";
import ProjectFilters from "@/components/projects/ProjectFilters";
import type { GetStaticProps } from "next";
import { useRouter } from "next/router";
import React, { useMemo } from "react";
import {
  filterProjects,
  parseFilterQuery,
  splitLabs,
  type ProjectFilter,
} from "@/content/filters";
import {
  getFilterOptions,
  getProjects,
  type FilterOptions,
  type ProjectView,
} from "@/content/projects/load";

type ProjectsProps = { projects: ProjectView[]; options: FilterOptions };

export const getStaticProps: GetStaticProps<ProjectsProps> = () => {
  const projects = getProjects();
  return { props: { projects, options: getFilterOptions(projects) } };
};

const ProjectGrid = ({ projects, labs = false }: { projects: ProjectView[]; labs?: boolean }) => (
  <ul
    className={`grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:gap-x-8 ${labs ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}
  >
    {projects.map((project) => (
      <li key={project.id}>
        {/* Labs stay compact: a challenge does not take the room of a main project. */}
        <ProjectCard project={project} size={labs ? "small" : "card"} />
      </li>
    ))}
  </ul>
);

const Index = ({ projects, options }: ProjectsProps) => {
  const router = useRouter();
  const known = useMemo(
    () => ({
      contexts: options.contexts.map((context) => context.value),
      technologies: options.technologies.map((technology) => technology.slug),
    }),
    [options],
  );

  // The static HTML lists every project; the filter from the address applies after hydration.
  const filter = router.isReady ? parseFilterQuery(router.query, known) : {};
  const filtered = filterProjects(projects, filter);
  const { main, labs } = splitLabs(filtered);

  const setFilter = (next: ProjectFilter) => {
    router.replace({ pathname: router.pathname, query: next }, undefined, {
      shallow: true,
      scroll: false,
    });
  };

  return (
    <div className="space-y-8 py-10">
      <h1 className="max-w-[24ch] text-2xl font-extrabold tracking-tight text-balance md:text-3xl">
        Quelques projets sur lesquels j&apos;ai travaillé.
      </h1>

      <p className="max-w-[70ch] text-lg text-pencil">
        Voici les projets sur lesquels j&apos;ai travaillé en tant qu&apos;indépendant,
        employé et membre d&apos;un collectif. Cette liste contient des projets concrets
        (résolution d&apos;une problématique) mais aussi de petits projets fun et des
        challenges.
      </p>

      <ProjectFilters options={options} filter={filter} onChange={setFilter} />

      <p aria-live="polite" className="text-sm text-pencil">
        {filtered.length} {filtered.length > 1 ? "projets" : "projet"}
      </p>

      {filtered.length === 0 && (
        <div className="space-y-3">
          <p>Aucun projet ne correspond à ces filtres.</p>
          <button
            type="button"
            onClick={() => setFilter({})}
            className="min-h-11 rounded-md border border-ink px-3 font-medium text-ink underline-offset-4 hover:underline"
          >
            Réinitialiser les filtres
          </button>
        </div>
      )}

      {main.length > 0 && (
        <section>
          <h2 className="sr-only">Projets principaux</h2>
          <ProjectGrid projects={main} />
        </section>
      )}

      {labs.length > 0 && (
        <section className="space-y-6 pt-6">
          <h2 className="text-xl font-bold">Labs</h2>
          <p className="text-pencil">
            Petits projets et challenges pour explorer une technique ou une animation.
          </p>
          <ProjectGrid projects={labs} labs />
        </section>
      )}
    </div>
  );
};

export default Index;
