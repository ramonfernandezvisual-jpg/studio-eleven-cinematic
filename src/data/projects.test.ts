import { describe, expect, it } from "vitest";
import { projects, TRAILER_FULL_URL, youtubeId } from "./projects";

const titles = () => projects.map(({ title }) => title);
const ids = () => projects.map(({ id }) => id);

describe("project configuration", () => {
  it("keeps the requested eight projects in the gallery order, Alaska first", () => {
    expect(titles()).toEqual(["Alaska", "THE SILENT GUARDS", "Drugstore", "GOLDFISH", "Nico and the Roof Monster", "27 | Wes Anderson Style Short Film", "The perfect plan", "Barcino Nº 29"]);
  });
  it("puts Alaska first, Drugstore in the third slot, GOLDFISH in the fourth, Nico in the fifth and Barcino last", () => {
    expect(ids().slice(2, 5)).toEqual(["drugstore", "goldfish", "nico"]);
    expect(ids().at(-1)).toBe("barcino");
  });
  it("uses vertical format only for Silence Guards", () => {
    expect(projects.filter(({ format }) => format === "vertical").map(({ id }) => id)).toEqual(["silence-guards"]);
  });
  it("has playable links for every project", () => {
    expect(projects.filter(({ videoUrl }) => videoUrl !== "").map(({ id }) => id)).toEqual(["alaska", "silence-guards", "drugstore", "goldfish", "nico", "wes", "moda-arquitectura", "barcino"]);
  });
  it("gives The perfect plan the requested link, English name, fashion film category and cover", () => {
    const plan = projects.find((p) => p.id === "moda-arquitectura");
    expect(plan?.title).toBe("The perfect plan");
    expect(plan?.tag).toEqual({ es: "Fashion film", en: "Fashion film" });
    expect(plan?.videoUrl).toBe("https://youtu.be/Q1xH6IFF5kc");
    expect(youtubeId("https://youtu.be/Q1xH6IFF5kc")).toBe("Q1xH6IFF5kc");
    expect(plan?.poster).toBeTruthy();
  });
  it("gives Alaska its YouTube link, concept film category and cover", () => {
    const alaska = projects.find((p) => p.id === "alaska");
    expect(alaska?.tag).toEqual({ es: "Film conceptual", en: "Concept film" });
    expect(alaska?.videoUrl).toBe("https://youtu.be/Dd9jKF6iv1Y");
    expect(youtubeId("https://youtu.be/Dd9jKF6iv1Y")).toBe("Dd9jKF6iv1Y");
    expect(alaska?.poster).toBeTruthy();
  });
  it("gives GOLDFISH its YouTube link, concept film category and cover", () => {
    const g = projects.find((p) => p.id === "goldfish");
    expect(g?.tag).toEqual({ es: "Film conceptual", en: "Concept film" });
    expect(g?.videoUrl).toBe("https://youtu.be/LeUakyVRaJo");
    expect(youtubeId("https://youtu.be/LeUakyVRaJo")).toBe("LeUakyVRaJo");
    expect(g?.poster).toBeTruthy();
  });
  it("gives the Barcino ad the requested YouTube link", () => {
    expect(projects.find((p) => p.id === "barcino")?.videoUrl).toBe("https://youtu.be/4Y3LLGwufhk");
    expect(youtubeId("https://youtu.be/4Y3LLGwufhk")).toBe("4Y3LLGwufhk");
  });
  it("gives the Nico short the requested YouTube link and English title", () => {
    const nico = projects.find((p) => p.id === "nico");
    expect(nico?.videoUrl).toBe("https://youtu.be/5uAEyZtJidI");
    expect(nico?.title).toBe("Nico and the Roof Monster");
    expect(youtubeId("https://youtu.be/5uAEyZtJidI")).toBe("5uAEyZtJidI");
  });
  it("gives the Wes short the requested YouTube link", () => {
    expect(projects.find((p) => p.id === "wes")?.videoUrl).toBe("https://youtu.be/Z6_exORVQ-A");
    expect(youtubeId("https://youtu.be/Z6_exORVQ-A")).toBe("Z6_exORVQ-A");
  });
  it("gives every playable project a poster image", () => {
    for (const id of ["silence-guards", "drugstore", "wes", "nico", "barcino", "moda-arquitectura"]) {
      const project = projects.find((p) => p.id === id);
      expect(project?.poster).toBeTruthy();
    }
  });
  it("uses the requested names and types for Wes and Drugstore", () => {
    expect(projects.find((p) => p.id === "wes")?.title).toBe("27 | Wes Anderson Style Short Film");
    expect(projects.find((p) => p.id === "drugstore")?.tag).toEqual({ es: "Spot · Homenaje a Levi's", en: "Ad · Levi's homage" });
  });
  it("leaves the full trailer link empty", () => { expect(TRAILER_FULL_URL).toBe(""); });
  it("supports YouTube watch, short and share links", () => {
    for (const url of ["https://www.youtube.com/watch?v=abcdefghijk", "https://youtu.be/abcdefghijk", "https://youtube.com/shorts/abcdefghijk"]) expect(youtubeId(url)).toBe("abcdefghijk");
  });
  it("does not enable playback for an empty or non-YouTube link", () => { expect(youtubeId("")).toBe(""); expect(youtubeId("https://example.com/watch?v=abcdefghijk")).toBe(""); });
});
