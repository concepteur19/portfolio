import React from "react";
import type { FilterOptions } from "@/content/projects/load";
import type { ProjectFilter } from "@/content/filters";

type ProjectFiltersProps = {
  options: FilterOptions;
  filter: ProjectFilter;
  onChange: (filter: ProjectFilter) => void;
};

const selectClass =
  "min-h-11 w-full rounded-md border border-pencil bg-paper px-3 text-graphite";

const ProjectFilters: React.FC<ProjectFiltersProps> = ({ options, filter, onChange }) => {
  const update = (key: keyof ProjectFilter, value: string) => {
    const next = { ...filter };
    if (value) next[key] = value;
    else delete next[key];
    onChange(next);
  };

  return (
    <form
      className="flex flex-col gap-4 sm:flex-row sm:items-end"
      onSubmit={(event) => event.preventDefault()}
      aria-label="Filtrer les projets"
    >
      <label className="flex flex-col gap-1 sm:w-56">
        <span className="text-sm font-medium text-pencil">Cadre</span>
        <select
          className={selectClass}
          value={filter.cadre ?? ""}
          onChange={(event) => update("cadre", event.target.value)}
        >
          <option value="">Tous les cadres</option>
          {options.contexts.map((context) => (
            <option key={context.value} value={context.value}>
              {context.label} ({context.count})
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1 sm:w-56">
        <span className="text-sm font-medium text-pencil">Technologie</span>
        <select
          className={selectClass}
          value={filter.tech ?? ""}
          onChange={(event) => update("tech", event.target.value)}
        >
          <option value="">Toutes les technologies</option>
          {options.technologies.map((technology) => (
            <option key={technology.slug} value={technology.slug}>
              {technology.name} ({technology.count})
            </option>
          ))}
        </select>
      </label>

      {(filter.cadre || filter.tech) && (
        <button
          type="button"
          onClick={() => onChange({})}
          className="min-h-11 rounded-md border border-ink px-3 font-medium text-ink underline-offset-4 hover:underline"
        >
          Réinitialiser les filtres
        </button>
      )}
    </form>
  );
};

export default ProjectFilters;
