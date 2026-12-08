import { describe, expect, it } from "vitest";
import { describeNoteDraft } from "../index";

describe("describeNoteDraft", () => {
  it("cannot save an empty box when there is no note yet", () => {
    expect(describeNoteDraft("", null)).toEqual({
      length: 0,
      maxLength: 2000,
      tooLong: false,
      empty: true,
      unsaved: false,
      canSave: false,
    });
  });

  it("treats whitespace as empty", () => {
    const state = describeNoteDraft("   \n ", null);
    expect(state.empty).toBe(true);
    expect(state.unsaved).toBe(true);
    expect(state.canSave).toBe(false);
  });

  it("can save new text", () => {
    const state = describeNoteDraft("Generics are like parameters", null);
    expect(state.length).toBe(28);
    expect(state.unsaved).toBe(true);
    expect(state.canSave).toBe(true);
  });

  it("has nothing to save when the box matches the saved note", () => {
    const state = describeNoteDraft("Same text", "Same text");
    expect(state.unsaved).toBe(false);
    expect(state.canSave).toBe(false);
  });

  it("can save an edit to a saved note", () => {
    const state = describeNoteDraft("Same text, more", "Same text");
    expect(state.unsaved).toBe(true);
    expect(state.canSave).toBe(true);
  });

  it("allows exactly the maximum length", () => {
    const state = describeNoteDraft("a".repeat(2000), null);
    expect(state.tooLong).toBe(false);
    expect(state.canSave).toBe(true);
  });

  it("refuses one character over the maximum", () => {
    const state = describeNoteDraft("a".repeat(2001), null);
    expect(state.length).toBe(2001);
    expect(state.tooLong).toBe(true);
    expect(state.canSave).toBe(false);
  });
});
