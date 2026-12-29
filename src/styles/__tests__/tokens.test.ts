import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { projectContextValues } from "@/content/projects/schema";

const css = fs.readFileSync(path.join(__dirname, "..", "globals.css"), "utf8");

function block(selector: string): string {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`bloc ${selector} introuvable dans globals.css`);
  return css.slice(start, css.indexOf("\n}", start));
}

function colours(source: string): Record<string, string> {
  return Object.fromEntries(
    [...source.matchAll(/--color-([\w-]+):\s*(#[0-9a-f]{6})/gi)].map(([, name, hex]) => [name, hex]),
  );
}

const themes = { light: colours(block("@theme")), dark: colours(block(".dark")) };

function luminance(hex: string): number {
  const channels = [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16) / 255);
  const [r, g, b] = channels.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

function token(theme: keyof typeof themes, name: string): string {
  const value = themes[theme][name];
  if (!value) throw new Error(`token --color-${name} absent du thème ${theme}`);
  return value;
}

describe.each(Object.keys(themes) as (keyof typeof themes)[])("%s theme", (theme) => {
  it.each(["graphite", "pencil", "ink"])("%s on paper reaches 4.5:1", (name) => {
    expect(contrast(token(theme, name), token(theme, "paper"))).toBeGreaterThanOrEqual(4.5);
  });

  it.each(projectContextValues)("context %s chip reaches 4.5:1", (context) => {
    const ratio = contrast(token(theme, `context-${context}-fg`), token(theme, `context-${context}-bg`));
    expect(ratio).toBeGreaterThanOrEqual(4.5);
  });
});

function sourceFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === "__tests__" ? [] : sourceFiles(full);
    return /\.(tsx?|jsx?|css)$/.test(entry.name) ? [full] : [];
  });
}

it("never uses the margin colour for text (it is decorative only)", () => {
  const offenders = sourceFiles(path.join(__dirname, "..", "..")).filter((file) =>
    /\btext-margin\b/.test(fs.readFileSync(file, "utf8")),
  );
  expect(offenders).toEqual([]);
});
