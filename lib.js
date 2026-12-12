// Amer Karim Sound Levels - intensity, the decibel scale, and what distance does to a sound (no DOM)
(function (root) {
  'use strict';

  var I0 = 1e-12; // the quietest sound the ear hears, in watts per square metre

  function positive(v, name) {
    var n = Number(v);
    if (!isFinite(n) || n <= 0) throw new Error(name + ' لازم يكون أكبر من صفر');
    return n;
  }

  // The level in decibels of a sound of this intensity.
  function levelFromIntensity(intensity) {
    return 10 * Math.log10(positive(intensity, 'شدة الصوت') / I0);
  }

  // The intensity behind a level in decibels.
  function intensityFromLevel(level) {
    var l = Number(level);
    if (!isFinite(l)) throw new Error('مستوى الصوت لازم يكون رقم');
    return I0 * Math.pow(10, l / 10);
  }

  // A source of this power heard at this distance, spread over a sphere: I = P / (4 pi r^2).
  function intensityFromPower(power, distance) {
    var p = positive(power, 'قدرة المصدر');
    var r = positive(distance, 'المسافة');
    return p / (4 * Math.PI * r * r);
  }

  function levelAtDistance(power, distance) {
    return levelFromIntensity(intensityFromPower(power, distance));
  }

  // The level of several sources together, added as intensities rather than as decibels.
  function combinedLevel(levels) {
    if (!Array.isArray(levels) || levels.length === 0) throw new Error('اكتب مستويات الأصوات');
    var total = 0;
    levels.forEach(function (l, i) {
      var n = Number(l);
      if (!isFinite(n)) throw new Error('المستوى ' + (i + 1) + ' لازم يكون رقم');
      total += Math.pow(10, n / 10);
    });
    return 10 * Math.log10(total);
  }

  // How much the level drops when the same source is heard from further away: 20 log(r1 / r2).
  function levelChange(fromDistance, toDistance) {
    return 20 * Math.log10(positive(fromDistance, 'المسافة الأولى') / positive(toDistance, 'المسافة الثانية'));
  }

  // The distance at which the level has fallen by this many decibels.
  function distanceForDrop(levelDrop, startDistance) {
    var drop = Number(levelDrop);
    if (!isFinite(drop) || drop < 0) throw new Error('الانخفاض لازم يكون صفر أو أكثر');
    return positive(startDistance, 'المسافة الابتدائية') * Math.pow(10, drop / 20);
  }

  var api = {
    I0: I0,
    levelFromIntensity: levelFromIntensity,
    intensityFromLevel: intensityFromLevel,
    intensityFromPower: intensityFromPower,
    levelAtDistance: levelAtDistance,
    combinedLevel: combinedLevel,
    levelChange: levelChange,
    distanceForDrop: distanceForDrop
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.SoundLevels = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);