import React from "react";
import type { FilterOptions } from "@/content/projects/load";
import type { ProjectFilter } from "@/content/filters";

type ProjectFiltersProps = {
  options: FilterOptions;
  filter: ProjectFilter;
  onChange: (filter: ProjectFilter) => void;
};

const selectClass =
  "w-full rounded-lg border px-3 py-2 bg-white border-slate-300 dark:bg-slate-800 dark:border-slate-600";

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
        <span className="font-barlowMedium">Cadre</span>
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
        <span className="font-barlowMedium">Technologie</span>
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
          className="rounded-lg border px-3 py-2 font-barlowMedium border-slate-300 hover:border-primary-strong hover:text-primary-strong dark:border-slate-600 dark:hover:border-primary dark:hover:text-primary"
        >
          Réinitialiser les filtres
        </button>
      )}
    </form>
  );
};

export default ProjectFilters;
