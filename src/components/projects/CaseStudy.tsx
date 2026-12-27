import React from "react";
import type { CaseStudyView } from "@/content/projects/load";

const titles: Record<CaseStudyView[number]["section"], string> = {
  context: "Contexte",
  problem: "Problème",
  role: "Mon rôle",
  solution: "Solution",
  results: "Résultats",
  learnings: "Apprentissages",
};

// Sections arrive already ordered and without empty ones (see the project loader).
const CaseStudy: React.FC<{ sections: CaseStudyView }> = ({ sections }) => {
  if (sections.length === 0) return null;
  return (
    <div className="space-y-8 md:w-3/4">
      {sections.map(({ section, paragraphs }) => (
        <section key={section} className="space-y-3">
          <h2 className="font-barlowBold text-2xl">{titles[section]}</h2>
          {paragraphs.length > 1 ? (
            <ul className="list-disc space-y-2 pl-5 text-[15px]">
              {paragraphs.map((paragraph) => (
                <li key={paragraph}>{paragraph}</li>
              ))}
            </ul>
          ) : (
            <p className="text-[15px]">{paragraphs[0]}</p>
          )}
        </section>
      ))}
    </div>
  );
};

export default CaseStudy;
