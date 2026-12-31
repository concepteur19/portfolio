import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// WCAG 2.4.2: every page has a title. Since spec 003, titles come from the content and are
// rendered once by PageMeta (through _app); pages only return `meta` from getStaticProps.
// React splits mixed text and expressions into several children, which the server writes
// as « text <!-- -->value » inside <title>; a single expression avoids it (PR #9).
const srcDir = path.resolve(__dirname, "..");
const pagesDir = path.join(srcDir, "pages");
const pages = ["index.tsx", "about/index.tsx", "projects/index.tsx", "projects/[id].tsx", "404.tsx"];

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

const titlesOf = (source: string) =>
  [...source.matchAll(/<title>([\s\S]*?)<\/title>/g)].map((match) => match[1]);

describe("page titles", () => {
  it("PageMeta renders one title from a single child", () => {
    const source = fs.readFileSync(path.join(srcDir, "components/base/PageMeta.tsx"), "utf8");
    const titles = titlesOf(source);
    expect(titles, "no <title>").toHaveLength(1);
    expect(isSingleChild(titles[0]), titles[0]).toBe(true);
  });

  it.each(pages)("%s sets no title of its own and returns its metadata", (page) => {
    const source = fs.readFileSync(path.join(pagesDir, page), "utf8");
    expect(titlesOf(source)).toHaveLength(0);
    expect(source).toMatch(/getPageMeta\(|getNotFoundMeta\(/);
  });
});
