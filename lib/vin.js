const YEAR_MAP = {
  A: 2010, B: 2011, C: 2012, D: 2013, E: 2014,
  F: 2015, G: 2016, H: 2017, J: 2018, K: 2019,
  L: 2020, M: 2021, N: 2022, P: 2023, R: 2024, S: 2025,
};

const TRUCK_WMIS = new Set(['1C6', '1C4', '1FT', '2FT', '3FT', '1GC', '2GC', '3GC', '1GT', '2GT', '3GT']);

function decodeYear(vin) {
  return YEAR_MAP[vin[9].toUpperCase()] ?? 2020;
}

function decodeRegion(vin) {
  const c = vin[0].toUpperCase();
  if (c >= '1' && c <= '5') return 'north_america';
  if (c >= 'S' && c <= 'Z') return 'europe';
  return 'other';
}

function isTruck(vin) {
  return TRUCK_WMIS.has(vin.substring(0, 3).toUpperCase());
}

function vinSeed(vin) {
  return vin.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
}

module.exports = { decodeYear, decodeRegion, isTruck, vinSeed };
