import { expect, test } from "vitest";

import { parseHex, toHex } from "./hex";
import { fromRgb } from "./rgb";

test("Color - hex - convert", () => {
  expect(parseHex("#FF00FF")).toStrictEqual(fromRgb(255, 0, 255));
  expect(parseHex("#FF00FFFF")).toStrictEqual(fromRgb(255, 0, 255, 1.0));

  expect(parseHex("")).toBeUndefined();
  expect(parseHex("#FF")).toBeUndefined();
  expect(parseHex("FFFFFFF")).toBeUndefined();
  expect(parseHex("#")).toBeUndefined();
  expect(parseHex("#FF00FZ")).toBeUndefined();
  expect(parseHex("#FFFFF")).toBeUndefined();

  expect(toHex(fromRgb(255, 0, 255))).toStrictEqual("ff00ff");
});

test("Color - hex - shorthand", () => {
  expect(parseHex("#fff")).toStrictEqual(fromRgb(255, 255, 255));
  expect(parseHex("fff")).toStrictEqual(fromRgb(255, 255, 255));
  expect(parseHex("#1a3")).toStrictEqual(fromRgb(0x11, 0xaa, 0x33));
  expect(parseHex("#f008")).toStrictEqual(fromRgb(255, 0, 0, 0x88 / 255));
  expect(parseHex("#ff")).toBeUndefined();
  expect(parseHex("#ffg")).toBeUndefined();
});
