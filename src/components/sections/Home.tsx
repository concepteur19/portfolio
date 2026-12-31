import React from "react";
import Link from "next/link";
import { track } from "@/components/analytics/track";
import { BsArrowRight, BsDownload } from "react-icons/bs";
import Margin from "@/components/base/Margin";
import { buttonClasses } from "@/components/base/buttonClasses";
import { ProjectCard, ProjectFeature, ProjectMargin } from "@/components/projects/ProjectCard";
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

const textLink =
  "inline-flex min-h-11 items-center gap-2 font-bold text-ink underline decoration-rule decoration-2 underline-offset-4 hover:decoration-ink";

// Home page of spec 004 (FR-001 to FR-004): who, what he builds, how to reach him, then
// the featured projects (the first one in full), the everyday skills and a short career.
// One continuous red margin rule runs down the page (.notebook); details live on /about.
function Home({
  profile,
  currentRole,
  career,
  experienceLabel,
  everydaySkills,
  featuredProjects,
}: HomeProps) {
  const [lead, ...others] = featuredProjects;

  return (
    <div className="notebook space-y-16 pb-8 pt-8 lg:space-y-18 lg:pt-12">
      <Margin as="section" margin={profile.location} aria-labelledby="hero-title">
        <div className="grid items-center gap-x-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,28rem)]">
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
          <p className="max-w-[36ch] text-lg font-medium sm:text-xl sm:leading-snug">
            {profile.pitch}
          </p>
          <p className="max-w-[60ch] text-pencil">
            Aujourd&apos;hui chez {currentRole.organization}
            {currentRole.client ? `, en mission pour ${currentRole.client}` : ""}.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link href="/projects" className={buttonClasses.primary}>
              Voir mes projets
            </Link>
            <a
              href={profile.cv.path}
              download={profile.cv.downloadName}
              onClick={() => track({ name: "cv-telecharge", origine: "accueil" })}
              className={buttonClasses.secondary}
            >
              <BsDownload aria-hidden="true" /> Télécharger mon CV
            </a>
          </div>
        </div>
          {/* Under 640 px the sketch would push the projects down without telling more. */}
          <HeroSketch className="hidden w-full max-w-3xl pt-10 sm:block xl:pt-0" />
        </div>
      </Margin>

      {lead && (
        <section aria-labelledby="featured-title" className="space-y-12">
          <Margin>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6">
              <h2 id="featured-title" className="text-xl font-bold">
                Projets mis en avant
              </h2>
              <Link href="/projects" className={textLink}>
                Tous les projets <BsArrowRight aria-hidden="true" />
              </Link>
            </div>
          </Margin>

          <Margin margin={<ProjectMargin project={lead} withNote />}>
            <ProjectFeature project={lead} />
          </Margin>

          {others.length > 0 && (
            <Margin>
              <ul className="grid gap-x-8 gap-y-12 border-t border-rule pt-10 sm:grid-cols-2 lg:grid-cols-3">
                {others.map((project) => (
                  <li key={project.id}>
                    <ProjectCard project={project} />
                  </li>
                ))}
              </ul>
            </Margin>
          )}
        </section>
      )}

      {/* Short career and everyday skills side by side on wide screens (SC-003). */}
      <div className="grid gap-y-16 xl:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] xl:gap-x-10">
        <section aria-labelledby="career-title" className="space-y-6">
          <Margin>
            <div className="space-y-2">
              <h2 id="career-title" className="text-xl font-bold">
                Parcours
              </h2>
              <p className="text-pencil">
                {capitalize(experienceLabel)} d&apos;expérience en développement, en entreprise,
                en mission et en freelance.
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
            <Link href="/about" className={textLink}>
              Lire mon parcours complet <BsArrowRight aria-hidden="true" />
            </Link>
          </Margin>
        </section>

        <section aria-labelledby="skills-title">
          <Margin collapseXl>
            <div className="max-w-[70ch] space-y-3">
              <h2 id="skills-title" className="text-xl font-bold">
                Au quotidien
              </h2>
              <p className="text-lg">{everydaySkills.join(", ")}.</p>
            </div>
          </Margin>
        </section>
      </div>
    </div>
  );
}

export default Home;
