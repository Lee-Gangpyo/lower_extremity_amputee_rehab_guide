import { describe, expect, it } from "vitest";
import { guideParts, referenceCollection } from "@/lib/content";

describe("guide structure", () => {
  it("assigns nav labels, group ids, and order to every guide section", () => {
    for (const part of guideParts) {
      for (const group of part.groups) {
        expect(group.sections.length).toBeGreaterThan(0);

        group.sections.forEach((section, index) => {
          expect(section.navLabel.length).toBeGreaterThan(0);
          expect(section.groupId).toBe(group.id);
          expect(section.order).toBe(index + 1);
        });
      }
    }
  });

  it("keeps appendix items in a separate reference collection", () => {
    expect(referenceCollection.items.length).toBeGreaterThan(0);
    expect(referenceCollection.items.every((item) => item.kind === "reference")).toBe(
      true,
    );
  });
});
