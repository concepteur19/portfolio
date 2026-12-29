import React from "react";
import Margin from "@/components/base/Margin";
import { formatPeriod } from "@/content/dates";
import type { Experience as Entry } from "@/content";

const organizationLine = (entry: Entry) =>
  entry.client ? `${entry.organization}, en mission chez ${entry.client}` : entry.organization;

type ExperienceProps = {
  experiences: { main: Entry[]; early: Entry[] };
};

// Detailed career for the About page (spec 004, FR-022): the period sits in the margin.
const Experience: React.FC<ExperienceProps> = ({ experiences }) => (
  <div className="space-y-8">
    <ol className="space-y-8">
      {experiences.main.map((entry) => (
        <Margin key={entry.id} as="li" margin={formatPeriod(entry.start, entry.end)}>
          <div className="max-w-[70ch] space-y-2">
            <h3 className="text-lg font-bold leading-snug">{entry.role}</h3>
            <p className="text-pencil">
              {organizationLine(entry)}, {entry.location}
            </p>
            <ul className="list-disc space-y-1 pl-5">
              {entry.achievements.map((achievement) => (
                <li key={achievement}>{achievement}</li>
              ))}
            </ul>
          </div>
        </Margin>
      ))}
    </ol>

    {experiences.early.length > 0 && (
      <Margin margin="Débuts">
        <ul className="space-y-1">
          {experiences.early.map((entry) => (
            <li key={entry.id}>
              <span className="font-bold">{entry.role}</span>, {entry.organization}{" "}
              <span className="text-pencil">({formatPeriod(entry.start, entry.end)})</span>
            </li>
          ))}
        </ul>
      </Margin>
    )}
  </div>
);

export default Experience;
