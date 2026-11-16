import { describe, expect, test } from "vitest";

import { fromHsl, hslToRgb, lerpHsl, normalizeHsl, rgbToHsl, toHslString } from "./hsl";
import { fromRgb } from "./rgb";

test("Color - hsl - convert", () => {
  expect(hslToRgb(fromHsl(420, 0.31, 0.4))).toEqual(fromRgb(134, 134, 70));
  expect(hslToRgb(fromHsl(420, 0.31, 0.4, 0.7))).toEqual(fromRgb(134, 134, 70, 0.7));
});

describe("rgbToHsl", () => {
  test("returns hue in degrees", () => {
    expect(rgbToHsl(fromRgb(255, 0, 0))).toEqual(fromHsl(0, 1, 0.5));
    expect(rgbToHsl(fromRgb(255, 255, 0))).toEqual(fromHsl(60, 1, 0.5));
    expect(rgbToHsl(fromRgb(0, 255, 0))).toEqual(fromHsl(120, 1, 0.5));
    expect(rgbToHsl(fromRgb(0, 255, 255))).toEqual(fromHsl(180, 1, 0.5));
    expect(rgbToHsl(fromRgb(0, 0, 255))).toEqual(fromHsl(240, 1, 0.5));
    expect(rgbToHsl(fromRgb(255, 0, 255))).toEqual(fromHsl(300, 1, 0.5));
  });

  test("returns zero hue and saturation for grays", () => {
    expect(rgbToHsl(fromRgb(128, 128, 128, 0.5))).toEqual(fromHsl(0, 0, 128 / 255, 0.5));
  });

  test("round-trips through hslToRgb", () => {
    const colors = [
      fromRgb(0, 0, 255),
      fromRgb(18, 52, 86),
      fromRgb(200, 30, 140, 0.25),
      fromRgb(255, 128, 0),
      fromRgb(0, 0, 0),
      fromRgb(255, 255, 255),
    ];

    for (const color of colors) {
      expect(hslToRgb(rgbToHsl(color))).toEqual(color);
    }
  });
});

describe("normalizeHsl", () => {
  test("wraps hue into [0, 360)", () => {
    expect(normalizeHsl(fromHsl(360, 1, 0.5)).hue).toBe(0);
    expect(normalizeHsl(fromHsl(420, 1, 0.5)).hue).toBe(60);
    expect(normalizeHsl(fromHsl(-90, 1, 0.5)).hue).toBe(270);
  });
});

describe("toHslString", () => {
  test("formats hue in degrees", () => {
    expect(toHslString(rgbToHsl(fromRgb(0, 0, 255)))).toBe("hsl(240, 100%, 50%)");
    expect(toHslString(fromHsl(-120, 1.5, 0.25))).toBe("hsl(240, 100%, 25%)");
  });
});

describe("lerpHsl", () => {
  test("interpolates hue in degrees", () => {
    expect(lerpHsl(fromHsl(0, 1, 0.5), fromHsl(120, 1, 0.5), 0.5)).toEqual(fromHsl(60, 1, 0.5));
    expect(lerpHsl(fromHsl(120, 1, 0.5), fromHsl(0, 1, 0.5), 0.25)).toEqual(fromHsl(90, 1, 0.5));
  });

  test("takes the shorter arc across 0", () => {
    expect(lerpHsl(fromHsl(350, 1, 0.5), fromHsl(10, 1, 0.5), 0.5).hue).toBe(0);
    expect(lerpHsl(fromHsl(10, 1, 0.5), fromHsl(350, 1, 0.5), 0.25).hue).toBe(5);
    expect(lerpHsl(fromHsl(300, 1, 0.5), fromHsl(60, 1, 0.5), 0.5).hue).toBe(0);
  });

  test("returns the endpoints at t = 0 and t = 1", () => {
    const a = fromHsl(30, 0.2, 0.3, 0);
    const b = fromHsl(200, 0.8, 0.7, 1);

    expect(lerpHsl(a, b, 0)).toEqual(a);
    expect(lerpHsl(a, b, 1)).toEqual(b);
  });

  test("interpolates saturation, lightness and alpha", () => {
    expect(lerpHsl(fromHsl(0, 0, 0, 0), fromHsl(0, 1, 1, 1), 0.5)).toEqual(
      fromHsl(0, 0.5, 0.5, 0.5),
    );
  });
});
