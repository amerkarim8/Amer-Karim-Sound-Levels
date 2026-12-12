import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const S = require("../lib.js");

const close = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${a} should be ${b}`);

test("the decibel scale against the threshold of hearing", () => {
  close(S.levelFromIntensity(1e-12), 0);
  close(S.levelFromIntensity(1e-6), 60);
  close(S.levelFromIntensity(1), 120);
  close(S.levelFromIntensity(1e-9), 30);
});

test("the intensity behind a level", () => {
  close(S.intensityFromLevel(0), 1e-12);
  close(S.intensityFromLevel(60), 1e-6);
  close(S.intensityFromLevel(120), 1);
  close(S.levelFromIntensity(S.intensityFromLevel(85)), 85);
});

test("a source of a known power at a known distance", () => {
  close(S.intensityFromPower(1, 1), 1 / (4 * Math.PI));
  close(S.levelAtDistance(1, 1), 10 * Math.log10((1 / (4 * Math.PI)) / 1e-12));
  assert.ok(S.levelAtDistance(1, 1) > 108 && S.levelAtDistance(1, 1) < 110, "about 109 decibels a metre from a one watt source");
});

test("two sounds added as intensities, not as decibels", () => {
  close(S.combinedLevel([60, 60]), 63.0103, 1e-4);
  close(S.combinedLevel([70, 70]), 73.0103, 1e-4);
  close(S.combinedLevel([60]), 60);
  close(S.combinedLevel([80, 60]), 80.0432, 1e-4);
});

test("what doubling the distance does", () => {
  close(S.levelChange(1, 2), -6.0206, 1e-4);
  close(S.levelChange(2, 1), 6.0206, 1e-4);
  close(S.levelChange(5, 5), 0);
  close(S.distanceForDrop(6.0206, 1), 2, 1e-3);
});

test("what is refused", () => {
  assert.throws(() => S.levelFromIntensity(0), /شدة الصوت/);
  assert.throws(() => S.intensityFromPower(0, 1), /قدرة المصدر/);
  assert.throws(() => S.intensityFromPower(1, 0), /المسافة/);
  assert.throws(() => S.combinedLevel([]), /مستويات الأصوات/);
  assert.throws(() => S.combinedLevel(["loud"]), /المستوى 1/);
  assert.throws(() => S.distanceForDrop(-3, 1), /صفر أو أكثر/);
});

test("the file defines the global the page calls, with no module in sight", () => {
  const source = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  const context = vm.createContext({});
  vm.runInContext(source, context);
  assert.equal(typeof context.SoundLevels, "object");
  assert.ok(Math.abs(context.SoundLevels.levelFromIntensity(1e-6) - 60) < 1e-9);
});