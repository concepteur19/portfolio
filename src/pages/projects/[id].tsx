import Head from "next/head";
import Link from "next/link";
import React from "react";
import type { GetStaticPaths, GetStaticProps } from "next";
import { BsArrowLeft } from "react-icons/bs";
import Margin from "@/components/base/Margin";
import CaseStudy from "@/components/projects/CaseStudy";
import Gallery from "@/components/projects/Gallery";
import ProjectCover from "@/components/projects/ProjectCover";
import ProjectFacts from "@/components/projects/ProjectFacts";
import { getProject, getProjectIds, type ProjectView } from "@/content/projects/load";
import { siteUrl } from "@/content/site";

type ProjectPageProps = { project: ProjectView };

export const getStaticPaths: GetStaticPaths = () => ({
  paths: getProjectIds().map((id) => ({ params: { id } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<ProjectPageProps> = ({ params }) => ({
  props: { project: getProject(String(params?.id)) },
});

const ProjectPage = ({ project }: ProjectPageProps) => {
  const pageTitle = `${project.title} · Zobel Nguening`;
  // Share images only exist for image covers; spec 003 will generate the others.
  const shareImage =
    project.cover.kind === "image" ? new URL(project.cover.image.src, siteUrl).href : undefined;

  return (
    <article className="notebook py-10">
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={project.summary} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={project.summary} />
        <meta property="og:url" content={new URL(`/projects/${project.id}`, siteUrl).href} />
        {shareImage && <meta property="og:image" content={shareImage} />}
      </Head>

      <Margin
        margin={
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center gap-2 font-bold text-ink underline decoration-rule decoration-2 underline-offset-4 hover:decoration-ink"
          >
            <BsArrowLeft aria-hidden="true" /> Tous les projets
          </Link>
        }
      >
      {/* Spec 004, FR-008: one column on mobile (facts right after the summary), two columns
          on wide screens with the facts panel on the right, in view while scrolling. */}
      <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_20rem] xl:grid-rows-[auto_1fr]">
        <header className="min-w-0 space-y-4 xl:col-start-1">
          <h1 className="text-2xl font-extrabold tracking-tight text-balance md:text-3xl">
            {project.title}
          </h1>
          <p className="max-w-[70ch] text-lg text-pencil">{project.summary}</p>
        </header>

        <div className="xl:col-start-2 xl:row-span-2 xl:row-start-1">
          <ProjectFacts project={project} />
        </div>

        <div className="min-w-0 space-y-10 xl:col-start-1">
          {/* A large visual only when there is something to show (US2 scenario 4). */}
          {project.hasVisual && (
            <ProjectCover
              cover={project.cover}
              title={project.title}
              sizes="(min-width: 1024px) 720px, 100vw"
              fit="contain"
              preload
              className="max-w-3xl"
            />
          )}

          <CaseStudy sections={project.caseStudy} />

          {project.subprojects.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-xl font-bold">Sous-projets</h2>
              <ul className="grid gap-4 sm:grid-cols-2">
                {project.subprojects.map((subproject) => (
                  <li key={subproject.name} className="space-y-1 rounded-md border border-rule p-4">
                    <h3 className="text-lg font-bold">{subproject.name}</h3>
                    <p className="text-pencil">{subproject.summary}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <Gallery images={project.images} title={project.title} />
        </div>
      </div>
      </Margin>
    </article>
  );
};

export default ProjectPage;
