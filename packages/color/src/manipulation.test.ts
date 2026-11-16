import { describe, expect, it } from "vitest";

import { darken, desaturate, lighten, mix, saturate } from "./manipulation";
import { fromRgb } from "./rgb";

describe("manipulation", () => {
  it("should mix colors", () => {
    const white = fromRgb(255, 255, 255);
    const black = fromRgb(0, 0, 0);
    expect(mix(white, black, 0.5)).toEqual(fromRgb(127.5, 127.5, 127.5));
    expect(mix(white, black, 1)).toEqual(white);
    expect(mix(white, black, 0)).toEqual(black);
  });

  it("should lighten colors", () => {
    const black = fromRgb(0, 0, 0);
    const lightened = lighten(black, 0.5);
    expect(lightened.red).toBeCloseTo(128, -1);
    expect(lightened.green).toBeCloseTo(128, -1);
    expect(lightened.blue).toBeCloseTo(128, -1);
  });

  it("should darken colors", () => {
    const white = fromRgb(255, 255, 255);
    const darkened = darken(white, 0.5);
    expect(darkened.red).toBeCloseTo(128, -1);
    expect(darkened.green).toBeCloseTo(128, -1);
    expect(darkened.blue).toBeCloseTo(128, -1);
  });

  it("should saturate colors", () => {
    const gray = fromRgb(128, 128, 128);
    const saturated = saturate(gray, 0.5);
    expect(saturated.red).toBeGreaterThan(128);
    expect(saturated.blue).toBeLessThan(128);
  });

  it("should keep the hue of non-red colors", () => {
    const blue = fromRgb(0, 0, 255);
    expect(lighten(blue, 0.1)).toEqual(fromRgb(51, 51, 255));
    expect(darken(blue, 0.1)).toEqual(fromRgb(0, 0, 204));
    expect(desaturate(blue, 0.2)).toEqual(fromRgb(25, 25, 230));
    expect(saturate(fromRgb(64, 128, 64), 1)).toEqual(fromRgb(0, 192, 0));
  });

  it("should desaturate colors", () => {
    const red = fromRgb(255, 0, 0);
    const desaturated = desaturate(red, 0.5);
    expect(desaturated.red).toBeLessThan(255);
    expect(desaturated.green).toBeGreaterThan(0);
    expect(desaturated.blue).toBeGreaterThan(0);
  });
});
