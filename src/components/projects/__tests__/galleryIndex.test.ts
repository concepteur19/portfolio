import { describe, expect, it } from "vitest";
import { nextIndex, previousIndex } from "@/components/projects/galleryIndex";

describe("gallery index", () => {
  it("moves forward and wraps to the first image", () => {
    expect(nextIndex(0, 3)).toBe(1);
    expect(nextIndex(2, 3)).toBe(0);
  });

  it("moves backward and wraps to the last image", () => {
    expect(previousIndex(1, 3)).toBe(0);
    expect(previousIndex(0, 3)).toBe(2);
  });

  it("stays on a single image", () => {
    expect(nextIndex(0, 1)).toBe(0);
    expect(previousIndex(0, 1)).toBe(0);
  });
});
