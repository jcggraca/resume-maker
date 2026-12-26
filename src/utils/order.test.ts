import { describe, expect, it } from "vitest";
import { removeOrdered, updateOrdered } from "./order";

const items = () =>
  ["a", "b", "c"].map((id, order) => Object.freeze({ id, order, name: id }));
const ids = (list: { id: string }[]) => list.map(({ id }) => id).join("");

describe("ordered lists", () => {
  it("swaps an item with its neighbour and leaves the original list alone", () => {
    const before = items();
    const after = updateOrdered(before, { id: "a", order: 1 });

    expect(ids(after)).toBe("bac");
    expect(after.map(({ order }) => order)).toEqual([0, 1, 2]);
    expect(ids(before)).toBe("abc");
  });

  it("edits a field without moving the item", () => {
    const after = updateOrdered(items(), { id: "b", name: "new" });

    expect(ids(after)).toBe("abc");
    expect(after[1].name).toBe("new");
  });

  it("closes the gap a removed item leaves", () => {
    const after = removeOrdered(items(), "b");

    expect(ids(after)).toBe("ac");
    expect(after.map(({ order }) => order)).toEqual([0, 1]);
  });
});
