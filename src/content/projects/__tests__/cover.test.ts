import { describe, expect, it } from "vitest";
import { validateProjects } from "@/content/projects/load";

// Spec 004: main visual priority (FR-006), approved illustrations (FR-025), errors (FR-010).
const image = { src: "/x.png", width: 1280, height: 800 };
const logo = { src: "/logo.png", width: 64, height: 64 };
const sketch = { src: "/sketch.svg", width: 400, height: 300 };

const base = {
  title: "Projet test",
  summary: "Un projet de test.",
  context: "personal",
  period: { start: "2026-01" },
  role: "Développement",
  technologies: ["React"],
};

const view = (data: Record<string, unknown>) =>
  validateProjects([{ file: "test/index.ts", data: { ...base, id: "test", ...data } }])[0];

const approved = { image: sketch, alt: "Croquis : un écran", approved: true as const };

describe("main visual priority", () => {
  it("prefers a capture to an approved illustration", () => {
    const result = view({ images: [{ image, alt: "Accueil", format: "desktop" }], illustration: approved });
    expect(result.cover.kind).toBe("image");
    expect(result.hasVisual).toBe(true);
  });

  it("prefers an approved illustration to the logo", () => {
    const result = view({ logo, illustration: { ...approved, annotation: "le parcours clé" } });
    expect(result.cover).toEqual({
      kind: "illustration",
      image: sketch,
      alt: "Croquis : un écran",
      annotation: "le parcours clé",
    });
    expect(result.hasVisual).toBe(true);
  });

  it("ignores an illustration that Zobel has not approved", () => {
    const { approved: _, ...proposed } = approved;
    expect(view({ logo, illustration: proposed }).cover).toEqual({ kind: "logo", logo });
    const bare = view({ illustration: proposed });
    expect(bare.cover).toEqual({ kind: "placeholder" });
    expect(bare.hasVisual).toBe(false);
    expect(JSON.stringify(bare)).not.toContain("sketch.svg");
  });

  it("has no visual with a logo or the placeholder", () => {
    expect(view({ logo }).hasVisual).toBe(false);
    expect(view({}).hasVisual).toBe(false);
  });

  it("never produces initials", () => {
    expect(JSON.stringify(view({}))).not.toContain("initials");
  });
});

describe("featured note", () => {
  const entry = (id: string, note?: string) => ({
    file: `${id}/index.ts`,
    data: { ...base, id, featured: { order: id === "a" ? 1 : 2, note } },
  });

  it("is exposed on the view", () => {
    expect(validateProjects([entry("a", "livré seul")])[0].featuredNote).toBe("livré seul");
  });

  it("is limited to 60 characters and to one project", () => {
    expect(() => validateProjects([entry("a", "a".repeat(61))])).toThrow(
      "› featured.note : 60 caractères au maximum",
    );
    expect(() => validateProjects([entry("a", "un"), entry("b", "deux")])).toThrow(
      "src/content/projects/b/index.ts › featured.note : une seule annotation de mise en avant",
    );
  });
});

describe("illustration errors name the fiche and the field", () => {
  it("rejects an empty alt", () => {
    expect(() => view({ illustration: { ...approved, alt: " " } })).toThrow(
      "Contenu invalide dans src/content/projects/test/index.ts › illustration.alt : valeur vide",
    );
  });

  it("rejects an annotation over 60 characters", () => {
    expect(() => view({ illustration: { ...approved, annotation: "a".repeat(61) } })).toThrow(
      "› illustration.annotation : 60 caractères au maximum",
    );
  });

  it("rejects approved: false", () => {
    expect(() => view({ illustration: { ...approved, approved: false } })).toThrow(
      /illustration\.approved/,
    );
  });

  it("rejects a missing image", () => {
    expect(() => view({ illustration: { alt: "Croquis" } })).toThrow(/illustration\.image/);
  });
});
