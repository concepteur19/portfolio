import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// WCAG 2.4.2: every page has a title. React splits mixed text and expressions into several
// children, which the server writes as « text <!-- -->value » inside <title>; a single
// expression or plain text avoids it.
const pagesDir = path.resolve(__dirname, "../pages");
const pages = ["index.tsx", "about/index.tsx", "projects/index.tsx", "projects/[id].tsx"];

// Plain text, or one expression whose opening brace closes at the very end.
const isSingleChild = (content: string) => {
  if (!content.startsWith("{")) return !/[{}<]/.test(content);
  let depth = 0;
  for (let i = 0; i < content.length; i++) {
    if (content[i] === "{") depth++;
    if (content[i] === "}") depth--;
    if (depth === 0) return i === content.length - 1;
  }
  return false;
};

describe("page titles", () => {
  it.each(pages)("%s sets a title from a single child", (page) => {
    const source = fs.readFileSync(path.join(pagesDir, page), "utf8");
    const titles = [...source.matchAll(/<title>([\s\S]*?)<\/title>/g)].map((match) => match[1]);
    expect(titles, "no <title>").toHaveLength(1);
    expect(isSingleChild(titles[0]), titles[0]).toBe(true);
  });
});
