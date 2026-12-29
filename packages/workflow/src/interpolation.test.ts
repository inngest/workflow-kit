import { interpolate } from "./interpolation";

describe("interpolate", () => {
  const vars = {
    event: {
      data: {
        user: { name: "John", email: "john@example.com" },
        tags: ["a", "b"],
      },
    },
  };

  it("stringifies objects interpolated inside a larger string", () => {
    expect(interpolate("User data: !ref($.event.data.user)", vars)).toEqual(
      'User data: {"name":"John","email":"john@example.com"}',
    );
  });

  it("stringifies arrays interpolated inside a larger string", () => {
    expect(interpolate("Tags: !ref($.event.data.tags)", vars)).toEqual(
      'Tags: ["a","b"]',
    );
  });

  it("returns the raw value for a whole string ref", () => {
    expect(interpolate("!ref($.event.data.user)", vars)).toEqual({
      name: "John",
      email: "john@example.com",
    });
    expect(interpolate("!ref($.event.data.tags)", vars)).toEqual(["a", "b"]);
  });

  it("keeps dollar signs in interpolated values literal", () => {
    const dollarVars = {
      event: { data: { pricing: { label: "$$" }, note: "costs $& more" } },
    };
    expect(interpolate("Price: !ref($.event.data.pricing)", dollarVars)).toEqual(
      'Price: {"label":"$$"}',
    );
    expect(interpolate("Note: !ref($.event.data.note)", dollarVars)).toEqual(
      "Note: costs $& more",
    );
  });

  it("renders null and missing values as text", () => {
    const nullVars = { event: { data: { value: null } } };
    expect(interpolate('{"value": !ref($.event.data.value)}', nullVars)).toEqual(
      '{"value": null}',
    );
    expect(interpolate("Got: !ref($.event.data.missing)", nullVars)).toEqual(
      "Got: undefined",
    );
  });

  it("stringifies objects interpolated inside object values", () => {
    expect(
      interpolate({ label: "User data: !ref($.event.data.user)" }, vars),
    ).toEqual({
      label: 'User data: {"name":"John","email":"john@example.com"}',
    });
  });
});
