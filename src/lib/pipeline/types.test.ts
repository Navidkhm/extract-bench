import { describe, expect, it } from "vitest";
import { ExtractionRequest, FieldSpec, FieldType } from "./types";

describe("FieldType", () => {
  it.each(["string", "number", "boolean", "string_list"])("accepts %s", (value) => {
    expect(FieldType.safeParse(value).success).toBe(true);
  });

  it.each(["banana", "array", 42])("rejects %s", (value) => {
    expect(FieldType.safeParse(value).success).toBe(false);
  });
});

describe("FieldSpec", () => {
  const valid = { name: "salary", type: "number" };
  const passes = (input: unknown) => FieldSpec.safeParse(input).success;

  it("accepts a name and a type", () => {
    expect(passes(valid)).toBe(true);
  });

  it("accepts digits and _ in the name", () => {
    expect(passes({ ...valid, name: "min_salary_2" })).toBe(true);
  });

  it("rejects a missing name", () => {
    expect(passes({ type: "number" })).toBe(false);
  });

  it("accepts an optional description", () => {
    expect(passes({ ...valid, description: "Yearly, in EUR" })).toBe(true);
  });

  it("rejects an unknown type", () => {
    expect(passes({ ...valid, type: "money" })).toBe(false);
  });

  it.each(["", "   ", " salary ", "my salary", "a".repeat(41)])("rejects the name '%s'", (name) => {
    expect(passes({ ...valid, name })).toBe(false);
  });

  it("rejects a description over 200 characters", () => {
    expect(passes({ ...valid, description: "a".repeat(201) })).toBe(false);
  });
});

describe("ExtractionRequest", () => {
  const fields = (count: number) =>
    Array.from({ length: count }, (_, i) => ({ name: `field_${i}`, type: "string" }));
  const valid = { text: "Senior Vue developer, Berlin", fields: fields(1) };
  const passes = (input: unknown) => ExtractionRequest.safeParse(input).success;

  it("accepts text and 1 to 15 fields", () => {
    expect(passes(valid)).toBe(true);
    expect(passes({ ...valid, fields: fields(15) })).toBe(true);
  });

  it("needs at least 10 characters of text", () => {
    expect(passes({ ...valid, text: "a".repeat(9) })).toBe(false);
    expect(passes({ ...valid, text: "a".repeat(10) })).toBe(true);
  });

  it("rejects empty or too long text", () => {
    expect(passes({ ...valid, text: "" })).toBe(false);
    expect(passes({ ...valid, text: "a".repeat(10_001) })).toBe(false);
  });

  it("rejects text of only spaces", () => {
    expect(passes({ ...valid, text: " ".repeat(12) })).toBe(false);
  });

  it("counts length after trimming spaces", () => {
    expect(passes({ ...valid, text: `   ${"a".repeat(9)}   ` })).toBe(false);
  });

  it("rejects no fields or more than 15", () => {
    expect(passes({ ...valid, fields: [] })).toBe(false);
    expect(passes({ ...valid, fields: fields(16) })).toBe(false);
  });

  it("rejects two fields with the same name", () => {
    const twice = [
      { name: "salary", type: "number" },
      { name: "salary", type: "string" },
    ];
    expect(passes({ ...valid, fields: twice })).toBe(false);
  });

  it("rejects an invalid field in the list", () => {
    expect(passes({ ...valid, fields: [{ name: "salary", type: "money" }] })).toBe(false);
  });
});
