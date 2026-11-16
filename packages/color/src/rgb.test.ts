import { expect, test } from "vitest";

import { fromRgb, parseRgb } from "./rgb";

test("Color - rgb - convert", () => {
  expect(parseRgb("rgb(255, 0, 255)")).toStrictEqual(fromRgb(255, 0, 255));
  expect(parseRgb("rgb(  255,  0  , 255   )")).toStrictEqual(fromRgb(255, 0, 255));
  expect(parseRgb("rgba(255, 0, 255,1)")).toStrictEqual(fromRgb(255, 0, 255, 1));
  expect(parseRgb("rgba(255, 0, 255,  0.1)")).toStrictEqual(fromRgb(255, 0, 255, 0.1));
  expect(parseRgb("rgba(255, 0, 255, .5)")).toStrictEqual(fromRgb(255, 0, 255, 0.5));

  expect(parseRgb("")).toBeUndefined();
  expect(parseRgb("rgb(255, 0, 255, 1)")).toBeUndefined();
  expect(parseRgb("rgba(255, 0, 255)")).toBeUndefined();
  expect(parseRgb("rgb(10, 10, 300)")).toBeUndefined();
  expect(parseRgb("rgba(255, 0, 255, 1.5)")).toBeUndefined();
});

test("Color - rgb - percentages", () => {
  expect(parseRgb("rgb(100%, 50%, 0%)")).toStrictEqual(fromRgb(255, 128, 0));
  expect(parseRgb("rgb(0%, 0%, 0%)")).toStrictEqual(fromRgb(0, 0, 0));
  expect(parseRgb("rgba(100%, 100%, 100%, 0.5)")).toStrictEqual(fromRgb(255, 255, 255, 0.5));

  expect(parseRgb("rgb(101%, 0%, 0%)")).toBeUndefined();
  expect(parseRgb("rgb(100%, 0, 0)")).toBeUndefined();
});

test("Color - rgb - percentage alpha", () => {
  expect(parseRgb("rgba(255, 0, 0, 50%)")).toStrictEqual(fromRgb(255, 0, 0, 0.5));
  expect(parseRgb("rgba(255, 0, 0, 100%)")).toStrictEqual(fromRgb(255, 0, 0, 1));
  expect(parseRgb("rgba(255, 0, 0, 0%)")).toStrictEqual(fromRgb(255, 0, 0, 0));

  expect(parseRgb("rgba(255, 0, 0, 150%)")).toBeUndefined();
});
