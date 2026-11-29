import { describe, expect, it } from "vitest";
import { circuitReading, checkPracticeOutput, lessonPractice, localLessonAnswer } from "@/lib/courses/practice";
import { aiFundamentals } from "@/lib/courses/ai-fundamentals";

describe("key-free lesson experiments", () => {
  it("calculates a 5 V series circuit with two 100 ohm resistors", () => {
    expect(circuitReading(5, 100, 100, "series", true)).toEqual({ resistance: 200, current: .025, power: .125 });
  });
  it("calculates the parallel equivalent resistance", () => {
    expect(circuitReading(5, 100, 100, "parallel", true)).toEqual({ resistance: 50, current: .1, power: .5 });
  });
  it("an open switch stops current and power", () => {
    expect(circuitReading(5, 100, 100, "series", false).current).toBe(0);
    expect(circuitReading(5, 100, 100, "series", false).power).toBe(0);
  });
  it("rejects a zero resistance rather than displaying infinity", () => {
    expect(() => circuitReading(5, 0, 100, "parallel", true)).toThrow();
  });
  it("checks actual output instead of accepting partial matches", () => {
    expect(checkPracticeOutput(["spam"], "spam")).toBe(true);
    expect(checkPracticeOutput(["not spam"], "spam")).toBe(false);
    expect(checkPracticeOutput([], "spam")).toBe(false);
  });
  it("makes the AI practice a labelled classifier", () => {
    expect(lessonPractice(aiFundamentals, 1).expected).toBe("spam");
  });
  it("retrieves a relevant lesson fact without a network request", () => {
    const lesson = aiFundamentals.lessons[0];
    if (!lesson) throw new Error("Missing lesson");
    const point = lesson.points[2];
    if (!point) throw new Error("Missing point");
    expect(localLessonAnswer(lesson, "What ingredients does training need?")).toContain(point);
  });
});