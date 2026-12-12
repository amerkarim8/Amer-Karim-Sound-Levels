# Amer Karim - Sound Levels

The decibel side of sound as a working page: the level of a sound from its intensity and back, the level a
source of a known power reaches at a distance, several sources added together, and what moving further away
does to the level.

Every number on the page comes from `lib.js`, the same file the test suite runs.

## What it does

- **Intensity and the decibel scale**: the threshold of hearing is 1e-12 W/m², so that reads 0 dB, a
  millionth of a watt per square metre reads 60 dB and one watt reads 120 dB, and the conversion works the
  other way too.
- **A source at a distance**: the power spread over a sphere, so a one watt source a metre away is about
  109 dB, and the level at any other distance.
- **Several sources**: added as intensities rather than as decibels, so two 60 dB sounds make 63 dB and not
  120, and a 60 dB sound beside an 80 dB one barely changes it.
- **Distance**: the change in level when the same source is heard from two distances, which is 6 dB down for
  every doubling, and the distance at which the level has dropped by a given number of decibels.
- Refusals: a zero or negative intensity, power or distance, an empty list of levels, a level that is not a
  number, and a negative drop.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`. One test loads the file in a bare context with no module and asserts the global the page
calls exists.

## Files

- `lib.js` - the decibel conversions, the sphere, the sum and the distance rule, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/sound-levels.test.mjs` - the suite.

## License

MIT, Amer Karim.