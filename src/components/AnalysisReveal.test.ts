import { describe, expect, it } from "vitest";
import { buildRevealLayers } from "./AnalysisReveal";
import type { AnalysisResult } from "@/types/emotions";

describe("buildRevealLayers", () => {
  it("maps the strongest live result in order to Spoken, Felt, and Unsaid", () => {
    const result: AnalysisResult = {
      happiness: 72,
      sadness: 12,
      anger: 8,
      fear: 6,
      surprise: 18,
      disgust: 4,
      hiddenAnxiety: 48,
      hiddenInsecurity: 21,
      hiddenLoneliness: 14,
      hiddenGuilt: 9,
      hiddenHappiness: 32,
      hiddenLove: 27,
      suppressedAnger: 23,
      suppressedSadness: 31,
      suppressedFear: 11,
      suppressedDesire: 56,
      suppressedJoy: 19,
      suppressedLove: 42,
      emotionalMasking: 36,
      innerConflict: 29,
      accuracy: 87,
      suggestions: [],
      advice: "",
      deepInsight: "A sample insight.",
      uploadType: "webcam",
    };

    expect(buildRevealLayers(result).map(({ name, signal, score }) => ({ name, signal, score }))).toEqual([
      { name: "Spoken", signal: "Happiness", score: 72 },
      { name: "Felt", signal: "Hidden Anxiety", score: 48 },
      { name: "Unsaid", signal: "Suppressed Desire", score: 56 },
    ]);
  });
});