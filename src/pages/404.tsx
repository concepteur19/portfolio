import Link from "next/link";
import React from "react";
import type { GetStaticProps } from "next";
import Margin from "@/components/base/Margin";
import { buttonClasses } from "@/components/base/buttonClasses";
import { getNotFoundHeading, getNotFoundMeta, type PageMetaView } from "@/content/seo";

type NotFoundProps = { heading: string; meta: PageMetaView };

export const getStaticProps: GetStaticProps<NotFoundProps> = () => {
  return { props: { heading: getNotFoundHeading(), meta: getNotFoundMeta() } };
};

// Site 404 (spec 003, FR-010): not indexed, in the notebook layout, with a way back.
const NotFound = ({ heading }: NotFoundProps) => (
  <div className="notebook py-16">
    <Margin margin="404">
      <div className="max-w-[60ch] space-y-5">
        <h1 className="text-2xl font-extrabold tracking-tight md:text-3xl">{heading}</h1>
        <p className="text-lg text-pencil">
          Cette adresse ne mène à aucune page. Le lien est peut-être ancien ou incomplet.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/" className={buttonClasses.primary}>
            Revenir à l&apos;accueil
          </Link>
          <Link href="/projects" className={buttonClasses.secondary}>
            Voir les projets
          </Link>
        </div>
      </div>
    </Margin>
  </div>
);

export default NotFound;
