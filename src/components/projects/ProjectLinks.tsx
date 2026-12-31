import React from "react";
import { BiLinkExternal } from "react-icons/bi";
import { track } from "@/components/analytics/track";
import type { ProjectView } from "@/content/projects/load";

type ProjectLinksProps = {
  /** Fiche id, sent with the « lien-projet » event (spec 003). */
  projectId: string;
  links: ProjectView["links"];
  title: string;
};

// External links of a project as ink text links on one line (spec 004): lighter than
// boxed buttons, so three links fit a card. An archived link stays visible but is not
// clickable (spec 002, FR-009).
const ProjectLinks: React.FC<ProjectLinksProps> = ({ projectId, links, title }) => {
  if (links.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-x-5">
      {links.map((link) => (
        <li key={link.url}>
          {link.archived ? (
            <span className="inline-flex min-h-11 items-center text-sm text-pencil">
              Démo hors ligne
            </span>
          ) : (
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track({ name: "lien-projet", projet: projectId, type: link.type })}
              aria-label={`${link.label} de ${title} (nouvel onglet)`}
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-ink underline decoration-rule decoration-2 underline-offset-4 hover:decoration-ink"
            >
              {link.label}
              <BiLinkExternal size={14} aria-hidden="true" />
            </a>
          )}
        </li>
      ))}
    </ul>
  );
};

export default ProjectLinks;
