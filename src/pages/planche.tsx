import Head from "next/head";
import React from "react";
import type { GetStaticProps } from "next";
import ProjectCover from "@/components/projects/ProjectCover";
import { getAllIllustrations, type IllustrationProposal } from "@/content/projects/load";

// Validation board for Zobel (spec 004, FR-025, T019). Preview deployments only: the page
// does not exist in production, and it is deleted before the merge (T044).
type BoardProps = { sketches: IllustrationProposal[] };

export const getStaticProps: GetStaticProps<BoardProps> = () => {
  if (process.env.VERCEL_ENV === "production") return { notFound: true };
  return { props: { sketches: getAllIllustrations() } };
};

const Board = ({ sketches }: BoardProps) => (
  <div className="space-y-10 py-10">
    <Head>
      <title>Planche des croquis · validation</title>
      <meta name="robots" content="noindex, nofollow" />
    </Head>
    <header className="max-w-[70ch] space-y-3">
      <h1 className="text-2xl font-extrabold">Planche des croquis</h1>
      <p className="text-pencil">
        Chaque croquis proposé, en thème clair et en thème sombre. Un croquis ne s&apos;affiche
        sur le site qu&apos;une fois validé.
      </p>
    </header>
    <ul className="space-y-12">
      {sketches.map((sketch) => (
        <li key={sketch.id} className="space-y-4">
          <h2 className="text-xl font-bold">
            {sketch.title}{" "}
            <span className="text-sm font-normal text-pencil">
              {sketch.approved ? "validé" : "en attente de validation"}
            </span>
          </h2>
          <p className="text-sm text-pencil">Texte alternatif : {sketch.alt}</p>
          <div className="grid gap-6 md:grid-cols-2">
            {["", "dark"].map((theme) => (
              <div key={theme || "light"} className={`${theme} rounded-md bg-paper p-4 text-graphite`}>
                <ProjectCover
                  cover={{ kind: "illustration", image: sketch.image, alt: sketch.alt, annotation: sketch.annotation }}
                  title={sketch.title}
                  sizes="50vw"
                />
              </div>
            ))}
          </div>
        </li>
      ))}
    </ul>
  </div>
);

export default Board;
