import { describe, expect, it } from "vitest";
import { selectGeminiModels } from "@/lib/gemini-models";

describe("Gemini model selection", () => {
  it("prefers Gemini 3.5 Flash when advertised", () => {
    const models = ["gemini-4.0-pro", "gemini-3.1-flash-lite", "gemini-3.5-flash"].map((name) => ({ name: `models/${name}`, supportedGenerationMethods: ["generateContent"] }));
    expect(selectGeminiModels(models)[0]).toBe("gemini-3.5-flash");
  });
  it("never requests an unavailable 3.5 model", () => {
    expect(selectGeminiModels([{ name: "models/gemini-2.5-flash", supportedGenerationMethods: ["generateContent"] }])).toEqual(["gemini-2.5-flash"]);
  });
  it("excludes non-text and non-generation models", () => {
    expect(selectGeminiModels([{ name: "models/gemini-3.5-flash-image", supportedGenerationMethods: ["generateContent"] }, { name: "models/gemini-3.5-flash", supportedGenerationMethods: ["countTokens"] }])).toEqual([]);
  });
});