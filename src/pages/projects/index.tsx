import Title from "@/components/base/Title";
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

const ProjectGrid = ({ projects }: { projects: ProjectView[] }) => (
  <ul className="grid grid-flow-row md:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-6 lg:gap-x-8">
    {projects.map((project) => (
      <li key={project.id}>
        <ProjectCard project={project} />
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
      <Title
        as="h1"
        className="text-5xl md:text-6xl sm:w-[90%] md:w-2/3"
        title="Quelques projets sur lesquels j'ai travaillé."
      />

      <p className="font-barlowItalic text-base sm:w-[62%]">
        Voici les projets sur lesquels j&apos;ai travaillé en tant qu&apos;indépendant,
        employé et membre d&apos;un collectif. Cette liste contient des projets concrets
        (résolution d&apos;une problématique) mais aussi de petits projets fun et des
        challenges.
      </p>

      <ProjectFilters options={options} filter={filter} onChange={setFilter} />

      <p aria-live="polite" className="font-barlowMedium text-gray-600 dark:text-gray-300">
        {filtered.length} {filtered.length > 1 ? "projets" : "projet"}
      </p>

      {filtered.length === 0 && (
        <div className="space-y-3">
          <p>Aucun projet ne correspond à ces filtres.</p>
          <button
            type="button"
            onClick={() => setFilter({})}
            className="rounded-lg border px-3 py-2 font-barlowMedium border-slate-300 dark:border-slate-600"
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
          <Title title="Labs" className="text-2xl" />
          <p className="text-gray-600 dark:text-gray-300">
            Petits projets et challenges pour explorer une technique ou une animation.
          </p>
          <ProjectGrid projects={labs} />
        </section>
      )}
    </div>
  );
};

export default Index;
