import { describe, expect, it } from "vitest";
import { studentGrades } from "@/lib/courses/grades";
import { selectGeminiModels } from "@/lib/gemini-models";

describe("student results", () => {
  it("shows only completed lesson quizzes as passed", () => {
    expect(studentGrades({ current_lesson: 2, progress_percent: 25 }, 4, false).lessons)
      .toEqual(["Passed", "Not completed", "Not completed", "Not completed"]);
  });
  it("does not invent a passing final grade from lesson progress", () => {
    expect(studentGrades({ current_lesson: 4, progress_percent: 100 }, 4, false).project).toBe("Awaiting pass");
    expect(studentGrades({ current_lesson: 4, progress_percent: 100 }, 4, true).project).toBe("Passed");
  });
  it("locks a project until all lessons are completed", () => {
    expect(studentGrades({ current_lesson: 1, progress_percent: 0 }, 4, false).project).toBe("Locked");
  });
});

describe("Gemini catalog discovery", () => {
  it("uses current catalog models, not a hardcoded retired model list", () => {
    expect(selectGeminiModels([
      { name: "models/gemini-9-flash", supportedGenerationMethods: ["generateContent"] },
      { name: "models/gemini-8-pro", supportedGenerationMethods: ["generateContent"] },
      { name: "models/gemini-9-embedding", supportedGenerationMethods: ["embedContent"] },
      { name: "models/gemini-9-flash-image", supportedGenerationMethods: ["generateContent"] },
    ])).toEqual(["gemini-9-flash", "gemini-8-pro"]);
  });
  it("prefers stable Flash text models over previews and rejects unsafe names", () => {
    expect(selectGeminiModels([
      { name: "models/gemini-9-flash-preview", supportedGenerationMethods: ["generateContent"] },
      { name: "models/gemini-8-flash", supportedGenerationMethods: ["generateContent"] },
      { name: "models/../../other", supportedGenerationMethods: ["generateContent"] },
    ])).toEqual(["gemini-8-flash", "gemini-9-flash-preview"]);
  });
});