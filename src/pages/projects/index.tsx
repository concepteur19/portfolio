import Margin from "@/components/base/Margin";
import { ProjectEntry, ProjectMargin } from "@/components/projects/ProjectCard";
import ProjectFilters from "@/components/projects/ProjectFilters";
import type { GetStaticProps } from "next";
import Head from "next/head";
import { useRouter } from "next/router";
import React, { useMemo } from "react";
import {
  filterProjects,
  parseFilterQuery,
  splitLabs,
  type ProjectFilter,
} from "@/content/filters";
import { getProfile } from "@/content";
import {
  getFilterOptions,
  getProjects,
  type FilterOptions,
  type ProjectView,
} from "@/content/projects/load";

type ProjectsProps = { projects: ProjectView[]; options: FilterOptions; displayName: string };

export const getStaticProps: GetStaticProps<ProjectsProps> = () => {
  const projects = getProjects();
  return {
    props: {
      projects,
      options: getFilterOptions(projects),
      displayName: getProfile().displayName,
    },
  };
};

// One ruled notebook line per project (spec 004): frame and period in the margin.
const ProjectList = ({ projects, labs = false }: { projects: ProjectView[]; labs?: boolean }) => (
  <ol>
    {projects.map((project) => (
      <Margin
        key={project.id}
        as="li"
        margin={<ProjectMargin project={project} />}
        className={`border-t border-rule ${labs ? "py-6" : "py-8"}`}
      >
        <ProjectEntry project={project} compact={labs} />
      </Margin>
    ))}
  </ol>
);
const Index = ({ projects, options, displayName }: ProjectsProps) => {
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
    <div className="notebook space-y-10 py-10">
      <Head>
        <title>{`Projets · ${displayName}`}</title>
      </Head>
      <Margin>
        <div className="space-y-4">
          <h1 className="max-w-[24ch] text-2xl font-extrabold tracking-tight text-balance md:text-3xl">
            Quelques projets sur lesquels j&apos;ai travaillé.
          </h1>
          <p className="max-w-[70ch] text-lg text-pencil">
            Voici les projets sur lesquels j&apos;ai travaillé en tant qu&apos;indépendant,
            employé et membre d&apos;un collectif. Cette liste contient des projets concrets
            (résolution d&apos;une problématique) mais aussi de petits projets fun et des
            challenges.
          </p>
        </div>
      </Margin>

      <Margin margin={<span aria-live="polite">{filtered.length} {filtered.length > 1 ? "projets" : "projet"}</span>}>
        <ProjectFilters options={options} filter={filter} onChange={setFilter} />
      </Margin>

      {filtered.length === 0 && (
        <Margin>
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
        </Margin>
      )}

      {main.length > 0 && (
        <section>
          <h2 className="sr-only">Projets principaux</h2>
          <ProjectList projects={main} />
        </section>
      )}

      {labs.length > 0 && (
        <section className="space-y-6 pt-6">
          <Margin>
            <div className="space-y-2">
              <h2 className="text-xl font-bold">Labs</h2>
              <p className="text-pencil">
                Petits projets et challenges pour explorer une technique ou une animation.
              </p>
            </div>
          </Margin>
          <ProjectList projects={labs} labs />
        </section>
      )}
    </div>
  );
};

export default Index;
