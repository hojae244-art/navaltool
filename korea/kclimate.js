/* Typical weather by month for Seoul, Busan and Jeju, shared by the Korea trip planner and month guides.
   Rounded from the Korea Meteorological Administration 1991-2020 climate normals (daily high and low in °C,
   rain in mm per month). These are long-term averages, not a forecast.
   SEASON notes: dates move a week or two each year; check the official forecast closer to the trip. */
const KCLIMATE = {
  seoul: { hi: [2, 5, 11, 18, 24, 28, 29, 30, 26, 20, 12, 4], lo: [-6, -3, 2, 8, 14, 19, 22, 23, 18, 11, 4, -3], rain: [17, 28, 37, 73, 104, 130, 414, 348, 141, 52, 51, 23] },
  busan: { hi: [8, 10, 14, 19, 23, 25, 28, 30, 27, 23, 17, 11], lo: [0, 1, 5, 10, 14, 18, 22, 24, 20, 14, 8, 2], rain: [35, 50, 90, 140, 160, 205, 330, 270, 180, 70, 50, 30] },
  jeju: { hi: [9, 10, 14, 18, 23, 26, 30, 30, 27, 23, 17, 12], lo: [4, 4, 7, 11, 15, 19, 24, 25, 21, 16, 10, 6], rain: [70, 55, 90, 90, 95, 170, 210, 270, 230, 95, 70, 55] },
};
// [id, icon, from 'MM-DD', to 'MM-DD', cities, English note]
const KSEASONS = [
  ['blossom', '🌸', '04-01', '04-12', ['seoul'], 'Cherry blossom season in Seoul (usually the first ten days of April). Yeouido and Seokchon Lake get very busy.'],
  ['blossom', '🌸', '03-25', '04-05', ['busan', 'jeju'], 'Cherry blossom season in the south (late March to early April).'],
  ['dust', '😷', '03-01', '05-15', ['seoul', 'busan', 'jeju'], 'Spring yellow dust and fine dust days are common. Check the air quality and carry a KF94 mask.'],
  ['rain', '🌧️', '06-20', '07-28', ['seoul', 'busan', 'jeju'], 'Monsoon season (jangma): heavy rain on many days. Plan indoor options and pack an umbrella.'],
  ['heat', '🥵', '07-20', '08-20', ['seoul', 'busan', 'jeju'], 'Hottest weeks of the year, humid, often above 33°C. Go out early or late.'],
  ['typhoon', '🌀', '08-01', '09-30', ['busan', 'jeju'], 'Typhoon season: ferries and flights to Jeju can be cancelled at short notice. Keep a spare day.'],
  ['typhoon', '🌀', '08-10', '09-20', ['seoul'], 'A typhoon can bring a day or two of storms. Keep an eye on the forecast.'],
  ['leaves', '🍁', '10-20', '11-10', ['seoul'], 'Autumn leaves peak in Seoul (late October to early November). Palaces and Namsan are at their best.'],
  ['leaves', '🍁', '11-01', '11-20', ['busan', 'jeju'], 'Autumn colours in the south (early to mid November).'],
  ['cold', '🥶', '12-20', '02-10', ['seoul'], 'Coldest weeks: often below −10°C at night with icy wind. Hat, gloves and thermal layers.'],
];
if (typeof window !== 'undefined') Object.assign(window, { KCLIMATE, KSEASONS });
