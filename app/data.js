// Atlas of Nations — data
// Figures are APPROXIMATE, for 2024 unless noted, rounded from public
// sources: UN World Population Prospects 2024 (population, median age),
// World Bank World Development Indicators (area, life expectancy, urban
// share), IMF World Economic Outlook October 2024 (nominal GDP). GDP per
// capita is nominal GDP / population, rounded. Nothing here is live data:
// the site is fully offline, so these are the 2024 snapshot it ships with.
// Every figure is labelled with its year on the site; see the About page.
export const DATA_YEAR = 2024;
export const SOURCES =
  'Population & median age: UN World Population Prospects 2024. ' +
  'Area, life expectancy & urban share: World Bank WDI. ' +
  'Nominal GDP: IMF World Economic Outlook, Oct 2024. ' +
  'All figures approximate and rounded; GDP per capita = GDP / population.';

// code, English name, Chinese name, continent, capital,
// population (millions), area (sq km), GDP nominal (US$ billions),
// GDP per capita (US$), life expectancy (years), median age (years),
// urban population (%)
export const COUNTRIES = [
  { code: 'CN', name: 'China', zh: '中国', continent: 'Asia', capital: 'Beijing', pop: 1412, area: 9596961, gdp: 18727, gdpPc: 13260, life: 78.2, age: 39.0, urban: 65 },
  { code: 'IN', name: 'India', zh: '印度', continent: 'Asia', capital: 'New Delhi', pop: 1450, area: 3287263, gdp: 3907, gdpPc: 2700, life: 67.7, age: 28.7, urban: 36 },
  { code: 'US', name: 'United States', zh: '美国', continent: 'North America', capital: 'Washington, D.C.', pop: 340, area: 9833517, gdp: 29172, gdpPc: 85800, life: 78.4, age: 38.5, urban: 83 },
  { code: 'ID', name: 'Indonesia', zh: '印度尼西亚', continent: 'Asia', capital: 'Jakarta', pop: 283, area: 1904569, gdp: 1403, gdpPc: 4960, life: 71.7, age: 30.1, urban: 58 },
  { code: 'PK', name: 'Pakistan', zh: '巴基斯坦', continent: 'Asia', capital: 'Islamabad', pop: 252, area: 881913, gdp: 374, gdpPc: 1480, life: 66.1, age: 20.6, urban: 37 },
  { code: 'NG', name: 'Nigeria', zh: '尼日利亚', continent: 'Africa', capital: 'Abuja', pop: 233, area: 923768, gdp: 253, gdpPc: 1090, life: 54.6, age: 18.1, urban: 54 },
  { code: 'BR', name: 'Brazil', zh: '巴西', continent: 'South America', capital: 'Brasília', pop: 216, area: 8515767, gdp: 2171, gdpPc: 10040, life: 76.5, age: 33.6, urban: 87 },
  { code: 'BD', name: 'Bangladesh', zh: '孟加拉国', continent: 'Asia', capital: 'Dhaka', pop: 173, area: 147570, gdp: 451, gdpPc: 2610, life: 73.8, age: 27.0, urban: 40 },
  { code: 'RU', name: 'Russia', zh: '俄罗斯', continent: 'Europe', capital: 'Moscow', pop: 144, area: 17098242, gdp: 2170, gdpPc: 15100, life: 72.5, age: 40.3, urban: 75 },
  { code: 'MX', name: 'Mexico', zh: '墨西哥', continent: 'North America', capital: 'Mexico City', pop: 130, area: 1964375, gdp: 1849, gdpPc: 14230, life: 75.4, age: 30.0, urban: 81 },
  { code: 'JP', name: 'Japan', zh: '日本', continent: 'Asia', capital: 'Tokyo', pop: 124, area: 377975, gdp: 4030, gdpPc: 32500, life: 84.1, age: 49.1, urban: 92 },
  { code: 'PH', name: 'Philippines', zh: '菲律宾', continent: 'Asia', capital: 'Manila', pop: 116, area: 300000, gdp: 437, gdpPc: 3770, life: 72.3, age: 25.3, urban: 48 },
  { code: 'EG', name: 'Egypt', zh: '埃及', continent: 'Africa', capital: 'Cairo', pop: 113, area: 1002450, gdp: 380, gdpPc: 3370, life: 70.5, age: 24.7, urban: 43 },
  { code: 'VN', name: 'Vietnam', zh: '越南', continent: 'Asia', capital: 'Hanoi', pop: 101, area: 331212, gdp: 476, gdpPc: 4700, life: 75.4, age: 32.5, urban: 39 },
  { code: 'CD', name: 'DR Congo', zh: '刚果（金）', continent: 'Africa', capital: 'Kinshasa', pop: 105, area: 2344858, gdp: 73, gdpPc: 700, life: 61.6, age: 16.0, urban: 46 },
  { code: 'DE', name: 'Germany', zh: '德国', continent: 'Europe', capital: 'Berlin', pop: 84, area: 357588, gdp: 4659, gdpPc: 55400, life: 81.7, age: 45.9, urban: 78 },
  { code: 'TR', name: 'Turkey', zh: '土耳其', continent: 'Asia', capital: 'Ankara', pop: 86, area: 783562, gdp: 1322, gdpPc: 15400, life: 77.2, age: 33.1, urban: 77 },
  { code: 'IR', name: 'Iran', zh: '伊朗', continent: 'Asia', capital: 'Tehran', pop: 90, area: 1648195, gdp: 436, gdpPc: 4840, life: 74.9, age: 32.0, urban: 76 },
  { code: 'TH', name: 'Thailand', zh: '泰国', continent: 'Asia', capital: 'Bangkok', pop: 72, area: 513120, gdp: 529, gdpPc: 7350, life: 76.4, age: 39.9, urban: 52 },
  { code: 'GB', name: 'United Kingdom', zh: '英国', continent: 'Europe', capital: 'London', pop: 69, area: 242495, gdp: 3640, gdpPc: 52800, life: 81.8, age: 40.2, urban: 84 },
  { code: 'FR', name: 'France', zh: '法国', continent: 'Europe', capital: 'Paris', pop: 68, area: 551695, gdp: 3171, gdpPc: 46600, life: 83.3, age: 42.1, urban: 81 },
  { code: 'IT', name: 'Italy', zh: '意大利', continent: 'Europe', capital: 'Rome', pop: 59, area: 302068, gdp: 2377, gdpPc: 40300, life: 83.5, age: 48.0, urban: 71 },
  { code: 'KR', name: 'South Korea', zh: '韩国', continent: 'Asia', capital: 'Seoul', pop: 52, area: 100210, gdp: 1713, gdpPc: 33100, life: 83.5, age: 45.0, urban: 81 },
  { code: 'CA', name: 'Canada', zh: '加拿大', continent: 'North America', capital: 'Ottawa', pop: 40, area: 9984670, gdp: 2242, gdpPc: 56200, life: 82.6, age: 41.0, urban: 82 },
  { code: 'AU', name: 'Australia', zh: '澳大利亚', continent: 'Oceania', capital: 'Canberra', pop: 27, area: 7692024, gdp: 1790, gdpPc: 66400, life: 83.7, age: 38.2, urban: 86 },
  { code: 'ES', name: 'Spain', zh: '西班牙', continent: 'Europe', capital: 'Madrid', pop: 48, area: 505370, gdp: 1709, gdpPc: 35400, life: 83.9, age: 45.3, urban: 81 },
  { code: 'AR', name: 'Argentina', zh: '阿根廷', continent: 'South America', capital: 'Buenos Aires', pop: 46, area: 2780400, gdp: 633, gdpPc: 13800, life: 77.7, age: 32.8, urban: 92 },
  { code: 'SA', name: 'Saudi Arabia', zh: '沙特阿拉伯', continent: 'Asia', capital: 'Riyadh', pop: 34, area: 2149690, gdp: 1069, gdpPc: 31500, life: 78.7, age: 30.1, urban: 85 },
];

export const CONTINENTS = ['All', 'Asia', 'Europe', 'Africa', 'North America', 'South America', 'Oceania'];

export const density = (c) => Math.round((c.pop * 1e6) / c.area);
export const fmtPop = (m) => (m >= 1000 ? (m / 1000).toFixed(2) + ' bn' : m + ' m');
export const fmtGdp = (b) => (b >= 1000 ? '$' + (b / 1000).toFixed(2) + ' tn' : '$' + b + ' bn');
export const fmtMoney = (n) => '$' + n.toLocaleString('en-US');
export const fmtNum = (n) => n.toLocaleString('en-US');
export const rankOf = (list, code) => list.findIndex((c) => c.code === code) + 1;
export const sortedBy = (key, desc = true) =>
  [...COUNTRIES].sort((a, b) => (desc ? b[key] - a[key] : a[key] - b[key]));
export const byCode = (code) => COUNTRIES.find((c) => c.code === code);
