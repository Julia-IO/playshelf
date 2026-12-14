import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resources, resourcesFor, subjects } from "@/data/resources";

describe("Math Problems", () => {
  it("belongs to Maths for ages 8+", () => {
    expect(resourcesFor("maths").map((game) => game.slug)).toContain("math-problem-practice");
    expect(resources.find((game) => game.slug === "math-problem-practice")?.ages).toBe("8+");
  });
});

describe("Little Maestro", () => {
  it("belongs to Music for approximately ages 5–10", () => {
    expect(resourcesFor("music").map((game) => game.slug)).toContain("little-maestro");
    expect(resources.find((game) => game.slug === "little-maestro")?.subjects).toEqual(["music"]);
    expect(resources.find((game) => game.slug === "little-maestro")?.ages).toBe("5–10");
  });
});

describe("Neuro Quest", () => {
  it("belongs to Biology for ages 7+", () => {
    expect(resourcesFor("biology").map((game) => game.slug)).toContain("neuro-quest");
    expect(resources.find((game) => game.slug === "neuro-quest")?.ages).toBe("7+");
  });
});

describe("Long Multiplication Coach", () => {
  it("belongs to Maths", () => {
    expect(resourcesFor("maths").map((game) => game.slug)).toContain("long-multiplication-coach");
    expect(resources.find((game) => game.slug === "long-multiplication-coach")?.subjects).toEqual(["maths"]);
  });
  it("has the requested 8+ age label", () => {
    expect(resources.find((game) => game.slug === "long-multiplication-coach")?.ages).toBe("8+");
  });
});

describe("Times Tables", () => {
  it("belongs to Maths", () => {
    expect(resourcesFor("maths").map((game) => game.slug)).toContain("times-tables");
    expect(resources.find((game) => game.slug === "times-tables")?.subjects).toEqual(["maths"]);
  });
  it("has the requested 6+ age label", () => {
    expect(resources.find((game) => game.slug === "times-tables")?.ages).toBe("6+");
  });
});

describe("Long Division Coach", () => {
  it("belongs to Maths", () => {
    expect(resourcesFor("maths").map((game) => game.slug)).toContain("long-division-coach");
    expect(resources.find((game) => game.slug === "long-division-coach")?.subjects).toEqual(["maths"]);
  });
  it("has the requested 8+ age label", () => {
    expect(resources.find((game) => game.slug === "long-division-coach")?.ages).toBe("8+");
  });
});

describe("Mission: Order of Operations", () => {
  it("belongs to Maths", () => {
    expect(resourcesFor("maths").map((game) => game.slug)).toContain("mission-order-of-operations");
    expect(resources.find((game) => game.slug === "mission-order-of-operations")?.subjects).toEqual(["maths"]);
  });

  it("has the requested 8+ age label", () => {
    expect(resources.find((game) => game.slug === "mission-order-of-operations")?.ages).toBe("8+");
  });
});

describe("Cat Tag vs Robot Cats", () => {
  it("belongs to By kids, for kids", () => {
    expect(resourcesFor("by-kids").map((game) => game.slug)).toContain("cat-tag-vs-robot-cats");
    expect(resources.find((game) => game.slug === "cat-tag-vs-robot-cats")?.subjects).toEqual(["by-kids"]);
  });

  it("has the requested 4+ age label", () => {
    expect(resources.find((game) => game.slug === "cat-tag-vs-robot-cats")?.ages).toBe("4+");
  });
});
describe("AI & Tech", () => {
  it("stays in the menu with no games", () => {
    expect(subjects.map((s) => s.id)).toContain("ai-tech");
    expect(resourcesFor("ai-tech")).toEqual([]);
  });
});
describe("Beat Lab", () => {
  it("belongs to Music", () => {
    expect(resourcesFor("music").map((game) => game.slug)).toContain("beat-lab");
    expect(resources.find((game) => game.slug === "beat-lab")?.subjects).toEqual(["music"]);
  });

  it("has the requested 8+ age label", () => {
    expect(resources.find((game) => game.slug === "beat-lab")?.ages).toBe("8+");
  });
});
describe("Little Town", () => {
  it("belongs to Creativity", () => {
    expect(resourcesFor("creativity").map((game) => game.slug)).toContain("little-town");
    expect(resources.find((game) => game.slug === "little-town")?.subjects).toEqual(["creativity"]);
  });

  it("has the requested 3+ age label", () => {
    expect(resources.find((game) => game.slug === "little-town")?.ages).toBe("3+");
  });
});
describe("Splat! Art Studio", () => {
  it("never invokes browser text-to-speech narration", () => {
    const game = readFileSync("public/games/splat-art-studio.html", "utf8");
    expect(game).not.toMatch(/speechSynthesis|SpeechSynthesisUtterance/);
  });

  it("belongs to Creativity", () => {
    expect(resourcesFor("creativity").map((game) => game.slug)).toContain("splat-art-studio");
    expect(resources.find((game) => game.slug === "splat-art-studio")?.subjects).toEqual(["creativity"]);
  });

  it("has the requested 7+ age label", () => {
    expect(resources.find((game) => game.slug === "splat-art-studio")?.ages).toBe("7+");
  });
});
describe("The Treasure Route", () => {
  it("belongs to Physics and Earth & Space", () => {
    expect(resourcesFor("physics").map((g) => g.slug)).toContain("la-ruta-del-tesoro");
    expect(resourcesFor("earth-space").map((g) => g.slug)).toContain("la-ruta-del-tesoro");
  });
  it("has the requested 7+ age label", () => {
    expect(resources.find((g) => g.slug === "la-ruta-del-tesoro")?.ages).toBe("7+");
  });
  it("never uses computer voice narration", () => {
    expect(readFileSync("public/games/la-ruta-del-tesoro.html", "utf8")).not.toMatch(/speechSynthesis|SpeechSynthesisUtterance/);
  });
});
