import Image from "next/image";
import Link from "next/link";
import React from "react";
import type { GetStaticProps } from "next";
import { BsDownload } from "react-icons/bs";
import Margin from "@/components/base/Margin";
import SocialIcon from "@/components/base/SocialIcon";
import { track } from "@/components/analytics/track";
import { buttonClasses } from "@/components/base/buttonClasses";
import Experience from "@/components/sections/Experience";
import portrait from "@/assets/images/pro.jpg";
import {
  fillExperience,
  getEducation,
  getExperienceSummary,
  getExperiences,
  getProfile,
  getSkillGroups,
  type Education,
  type Experience as Entry,
  type Profile,
  type SkillGroup,
} from "@/content";
import { getPageMeta, type PageMetaView } from "@/content/seo";

type AboutProps = {
  profile: Profile;
  tagline: string;
  experiences: { main: Entry[]; early: Entry[] };
  skillGroups: SkillGroup[];
  education: Education[];
  meta: PageMetaView;
};

export const getStaticProps: GetStaticProps<AboutProps> = () => {
  const profile = getProfile();
  return {
    props: {
      profile,
      tagline: fillExperience(profile.tagline, getExperienceSummary(new Date()).label),
      experiences: getExperiences(),
      skillGroups: getSkillGroups(),
      education: getEducation(),
      meta: getPageMeta("/about"),
    },
    // Regenerated daily on Vercel so the experience duration stays current.
    revalidate: 86400,
  };
};

// About page of spec 004 (FR-022): presentation, detailed career, every skill by domain,
// education, then contact and CV. It carries what the home page no longer shows.
const About = ({ profile, tagline, experiences, skillGroups, education }: AboutProps) => (
  <div className="notebook space-y-20 py-10">
    <Margin as="section" margin={profile.location} aria-labelledby="about-title">
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <div className="max-w-[70ch] space-y-5">
          <h1 id="about-title" className="text-2xl font-extrabold tracking-tight md:text-3xl">
            À propos
          </h1>
          <p className="text-lg font-medium">{tagline}</p>
          {profile.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <Image
          src={portrait}
          alt={`Portrait de ${profile.displayName}`}
          sizes="(min-width: 1024px) 256px, 192px"
          className="w-48 rounded-md border border-rule lg:w-64"
        />
      </div>
    </Margin>

    <section aria-labelledby="experience-title" className="space-y-8">
      <Margin>
        <h2 id="experience-title" className="text-xl font-bold">
          Expériences
        </h2>
      </Margin>
      <Experience experiences={experiences} />
    </section>

    <section aria-labelledby="skills-title" className="space-y-8">
      <Margin>
        <h2 id="skills-title" className="text-xl font-bold">
          Compétences
        </h2>
      </Margin>
      <div className="space-y-5">
        {skillGroups.map((group) => (
          <Margin key={group.id} margin={group.label}>
            <p className="max-w-[70ch]">
              <span className="sr-only">{group.label} : </span>
              {group.items.join(", ")}
            </p>
          </Margin>
        ))}
      </div>
    </section>

    <section aria-labelledby="education-title" className="space-y-8">
      <Margin>
        <h2 id="education-title" className="text-xl font-bold">
          Formation
        </h2>
      </Margin>
      <ul className="space-y-5">
        {education.map((entry) => (
          <Margin
            key={entry.id}
            as="li"
            margin={entry.startYear ? `${entry.startYear} - ${entry.endYear}` : String(entry.endYear)}
          >
            <p className="font-bold">{entry.degree}</p>
            <p className="text-pencil">{entry.school}</p>
          </Margin>
        ))}
      </ul>
    </section>

    <Margin as="section" aria-labelledby="contact-title">
      <div className="space-y-5">
        <h2 id="contact-title" className="text-xl font-bold">
          Me contacter
        </h2>
        <ul className="space-y-1">
          {profile.socials.map((social) => {
            const isMail = social.network === "email";
            return (
              <li key={social.network}>
                <Link
                  href={social.url}
                  aria-label={social.label}
                  target={isMail ? undefined : "_blank"}
                  rel={isMail ? undefined : "noopener noreferrer"}
                  onClick={() => track({ name: "contact", canal: social.network, origine: "a-propos" })}
                  className="inline-flex min-h-11 items-center gap-3 underline-offset-4 hover:text-ink hover:underline"
                >
                  <SocialIcon network={social.network} />
                  <span>{social.handle}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <a
          href={profile.cv.path}
          download={profile.cv.downloadName}
          onClick={() => track({ name: "cv-telecharge", origine: "a-propos" })}
          className={buttonClasses.secondary}
        >
          <BsDownload aria-hidden="true" /> Télécharger mon CV
        </a>
      </div>
    </Margin>
  </div>
);

export default About;
