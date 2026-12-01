import { describe, expect, it } from "vitest";
import { motionParts } from "@/lib/segment";

describe("motionParts", () => {
  it("keeps Thai text intact without inserting spaces", () => {
    const text = "ข้อความภาษาไทยไม่มีการเว้นวรรคแบบภาษาอังกฤษ";
    expect(motionParts(text, "th-TH")).toEqual([{ text, animate: true }]);
  });

  it("keeps Chinese text intact without inserting spaces", () => {
    const text = "中文文本不应该被自动插入空格";
    expect(motionParts(text, "zh-CN")).toEqual([{ text, animate: true }]);
  });

  it("preserves every source character and whitespace in segmented languages", () => {
    const text = "A quiet day, away from the city.";
    const parts = motionParts(text, "en");
    expect(parts.map((part) => part.text).join("")).toBe(text);
    expect(parts.some((part) => part.text === " " && !part.animate)).toBe(true);
  });

  it("keeps punctuation in its original position without animating it as a word", () => {
    const parts = motionParts("Hello, world!", "en");
    expect(parts.map((part) => part.text).join("")).toBe("Hello, world!");
    expect(parts.some((part) => part.text === "," && !part.animate)).toBe(true);
    expect(parts.some((part) => part.text === "!" && !part.animate)).toBe(true);
  });
});
