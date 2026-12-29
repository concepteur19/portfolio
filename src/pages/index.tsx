import fs from "node:fs";
import path from "node:path";
import type { GetStaticProps } from "next";
import Head from "next/head";
import Home, { type HomeProps } from "@/components/sections/Home";
import {
  getCurrentRole,
  getEverydaySkills,
  getExperienceSummary,
  getExperiences,
  getProfile,
} from "@/content";
import { getFeaturedProjects } from "@/content/projects/load";

// Short career on the home page: at most 4 lines (spec 004, FR-003).
const CAREER_LINES = 4;

export const getStaticProps: GetStaticProps<HomeProps> = () => {
  const profile = getProfile();

  const cvFile = path.join(process.cwd(), "public", profile.cv.path);
  if (!fs.existsSync(cvFile)) {
    throw new Error(`CV introuvable : public${profile.cv.path}`);
  }

  const { displayName, title, pitch, location, cv } = profile;

  return {
    props: {
      profile: { displayName, title, pitch, location, cv },
      currentRole: getCurrentRole(),
      career: getExperiences().main.slice(0, CAREER_LINES),
      experienceLabel: getExperienceSummary(new Date()).label,
      everydaySkills: getEverydaySkills(),
      featuredProjects: getFeaturedProjects(),
    },
    // Regenerated daily on Vercel so the experience duration stays current.
    revalidate: 86400,
  };
};

export default function Index(props: HomeProps) {
  const { displayName, title } = props.profile;
  return (
    <>
      <Head>
        <title>{`${displayName} · ${title}`}</title>
      </Head>
      <Home {...props} />
    </>
  );
}
