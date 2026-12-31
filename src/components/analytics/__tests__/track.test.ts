import { afterEach, describe, expect, it, vi } from "vitest";
import { EVENT_NAMES, ORIGINS, track } from "@/components/analytics/track";

const scope = globalThis as { window?: unknown };

afterEach(() => {
  delete scope.window;
});

describe("track", () => {
  it("does nothing outside the browser", () => {
    expect(() => track({ name: "cv-telecharge", origine: "accueil" })).not.toThrow();
  });

  it("does nothing when the measurement script is missing or blocked", () => {
    scope.window = {};
    expect(() => track({ name: "cv-telecharge", origine: "accueil" })).not.toThrow();
  });

  it("sends the event name and its properties once", () => {
    const send = vi.fn();
    scope.window = { umami: { track: send } };
    track({ name: "contact", canal: "github", origine: "pied-de-page" });
    expect(send).toHaveBeenCalledTimes(1);
    expect(send).toHaveBeenCalledWith("contact", { canal: "github", origine: "pied-de-page" });
  });

  it("swallows an error of the measurement script", () => {
    scope.window = {
      umami: {
        track: () => {
          throw new Error("réseau");
        },
      },
    };
    expect(() => track({ name: "projet-ouvert", projet: "kibreeze", origine: "projets" })).not.toThrow();
  });

  it("keeps event names within the 50 characters of the service", () => {
    for (const name of EVENT_NAMES) expect(name.length).toBeLessThanOrEqual(50);
  });

  it("uses the origins of the contract", () => {
    expect(ORIGINS).toEqual(["accueil", "projets", "a-propos", "projet", "navigation", "pied-de-page"]);
  });

  it("rejects an unknown event at compile time", () => {
    // @ts-expect-error: not an event of the contract
    track({ name: "clic-inconnu", origine: "accueil" });
  });
});
