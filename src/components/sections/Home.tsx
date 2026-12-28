import React from "react";
import Link from "next/link";
import { BsArrowRight, BsDownload } from "react-icons/bs";
import Annotation from "@/components/base/Annotation";
import Margin from "@/components/base/Margin";
import { buttonClasses } from "@/components/base/buttonClasses";
import ProjectCard from "@/components/projects/ProjectCard";
import HeroSketch from "@/components/sections/HeroSketch";
import { formatPeriod } from "@/content/dates";
import type { Experience, Profile } from "@/content";
import type { ProjectView } from "@/content/projects/load";

export type HomeProps = {
  profile: Pick<Profile, "displayName" | "title" | "pitch" | "location" | "cv">;
  currentRole: Experience;
  career: Experience[];
  experienceLabel: string;
  everydaySkills: string[];
  featuredProjects: ProjectView[];
};

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

const organizationLine = (entry: Experience) =>
  entry.client ? `${entry.organization}, en mission chez ${entry.client}` : entry.organization;


// Home page of spec 004 (FR-001 to FR-004): who, what he builds, how to reach him, then
// the featured projects, the everyday skills and a short career. Details live on /about.
function Home({
  profile,
  currentRole,
  career,
  experienceLabel,
  everydaySkills,
  featuredProjects,
}: HomeProps) {
  return (
    <div className="space-y-20 pb-20 pt-6 lg:space-y-24 lg:pt-12">
      <Margin as="section" margin={profile.location} aria-labelledby="hero-title">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)]">
          <div className="space-y-5">
            <div className="space-y-1">
              <h1
                id="hero-title"
                className="text-[clamp(2.25rem,6vw,3.75rem)] font-extrabold leading-[1.05] tracking-tight"
              >
                {profile.displayName}
              </h1>
              <p className="text-lg font-medium text-pencil">{profile.title}</p>
            </div>
            <p className="max-w-[34ch] text-lg font-medium sm:text-xl sm:leading-snug">
              {profile.pitch}
            </p>
            <p className="max-w-[60ch] text-pencil">
              {currentRole.role} chez {organizationLine(currentRole)}.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link href="/projects" className={buttonClasses.primary}>
                Voir mes projets
              </Link>
              <a
                href={profile.cv.path}
                download={profile.cv.downloadName}
                className={buttonClasses.secondary}
              >
                <BsDownload aria-hidden="true" /> Télécharger mon CV
              </a>
            </div>
          </div>
          <HeroSketch className="mx-auto w-full max-w-64 sm:max-w-xs lg:max-w-none" />
        </div>
      </Margin>

      {featuredProjects.length > 0 && (
        <Margin
          as="section"
          aria-labelledby="featured-title"
          margin={
            <Annotation decorative className="hidden lg:block">
              ceux dont je suis le plus fier
            </Annotation>
          }
        >
          <div className="space-y-8">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 id="featured-title" className="text-xl font-bold">
                Projets mis en avant
              </h2>
              <Link
                href="/projects"
                className="inline-flex min-h-11 items-center gap-2 font-medium text-ink underline-offset-4 hover:underline"
              >
                Tous les projets <BsArrowRight aria-hidden="true" />
              </Link>
            </div>
            <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
              {featuredProjects.map((project) => (
                <li key={project.id}>
                  <ProjectCard
                    project={project}
                    sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 100vw"
                  />
                </li>
              ))}
            </ul>
          </div>
        </Margin>
      )}

      <Margin as="section" aria-labelledby="skills-title">
        <div className="max-w-[70ch] space-y-3">
          <h2 id="skills-title" className="text-xl font-bold">
            Au quotidien
          </h2>
          <p className="text-lg">{everydaySkills.join(", ")}.</p>
        </div>
      </Margin>

      <section aria-labelledby="career-title" className="space-y-6">
        <Margin>
          <div className="space-y-2">
            <h2 id="career-title" className="text-xl font-bold">
              Parcours
            </h2>
            <p className="text-pencil">
              {capitalize(experienceLabel)} d&apos;expérience en développement, en entreprise, en
              mission et en freelance.
            </p>
          </div>
        </Margin>
        <ol className="space-y-4">
          {career.map((entry) => (
            <Margin key={entry.id} as="li" margin={formatPeriod(entry.start, entry.end)}>
              <p>
                <span className="font-bold">{entry.role}</span>, {entry.organization}
              </p>
            </Margin>
          ))}
        </ol>
        <Margin>
          <Link
            href="/about"
            className="inline-flex min-h-11 items-center gap-2 font-medium text-ink underline-offset-4 hover:underline"
          >
            Lire mon parcours complet <BsArrowRight aria-hidden="true" />
          </Link>
        </Margin>
      </section>
    </div>
  );
}

export default Home;
