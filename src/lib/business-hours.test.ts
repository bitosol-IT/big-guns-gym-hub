import { describe, expect, it } from "vitest";

import business from "@/data/business.json";
import { isOpenAt } from "@/lib/business-hours";

describe("Big Guns Gym opening hours", () => {
  it("opens Monday through Saturday at 5:30 AM in India", () => {
    expect(isOpenAt(new Date("2026-11-23T00:00:00.000Z"), business.hours)).toBe(true);
  });

  it("remains open at 9:29 PM on Saturday", () => {
    expect(isOpenAt(new Date("2026-11-28T15:59:00.000Z"), business.hours)).toBe(true);
  });

  it("closes at 9:30 PM on weekdays and Saturdays", () => {
    expect(isOpenAt(new Date("2026-11-23T16:00:00.000Z"), business.hours)).toBe(false);
  });

  it("stays closed on Sunday", () => {
    expect(isOpenAt(new Date("2026-11-29T00:00:00.000Z"), business.hours)).toBe(false);
  });
});