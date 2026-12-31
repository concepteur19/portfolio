import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Regression (2026-12-31): with the bare "umami" id on the script tag, window.umami resolved to the
// tag itself, the tracker never defined window.umami.track and no custom event was sent.
describe("Umami script tag", () => {
  const source = fs.readFileSync(path.join(__dirname, "..", "Analytics.tsx"), "utf8");

  it("does not use an id that shadows window.umami", () => {
    const id = source.match(/\bid="([^"]+)"/)?.[1];
    expect(id).toBeDefined();
    expect(id).not.toBe("umami");
  });
});
