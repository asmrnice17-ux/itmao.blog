export interface AirportPlan {
  index: number;
  name: string;
  priceText: string;
  priceCny: number | null;
  cycle: 'monthly' | 'annual' | 'quarterly' | 'one-time' | 'other';
  trafficText: string;
  trafficGb: number | null;
  reset: string;
  validity: string;
  features: string | null;
}

export interface AirportRecord {
  slug: string;
  rank: number;
  name: string;
  platformKey: string;
  docName: string;
  docNo: string | null;
  tier: string;
  tagline: string;
  shortLink: string;
  reviewUrl: string;
  aff: {
    id: string;
    codeNumber: string;
    inviteCode: string;
    url: string;
    host: string;
  };
  officialNote: string;
  verifiedAt: string;
  testedInHouse: boolean;
  pricing: {
    startPriceText: string;
    coupon: string | null;
    couponNote: string;
    minMonthlyCny: number | null;
    minMonthlyTrafficGb: number | null;
    minAnnualCny: number | null;
    minAnnualMonthlyEqCny: number | null;
    minAnnualTrafficGb: number | null;
    hasOneTimePlan: boolean;
    minOneTimeCny: number | null;
    minOneTimeTrafficGb: number | null;
    hasQuarterlyPlan: boolean;
    cyclesAvailable: string[];
  };
  specs: {
    lines: string[];
    protocols: string[];
    regions: string[];
    clients: string[];
    unlocks: string[];
    deviceLimit: string;
    speedLimit: string;
    multiplier: string;
    foundedYear: string;
    operatorLocation: string;
  };
  bestFor: string[];
  highlights: string[];
  plans: AirportPlan[];
}

const modules = import.meta.glob('./*.json', { eager: true }) as Record<string, { default: unknown }>;

const _allAirports: AirportRecord[] = Object.entries(modules)
  .filter(([filePath]) => !filePath.endsWith('manifest.json'))
  .map(([, mod]) => mod.default as AirportRecord)
  .sort((a, b) => a.rank - b.rank);

export function getAllAirports(): AirportRecord[] {
  return _allAirports;
}

export function getAirportBySlug(slug: string): AirportRecord | undefined {
  return _allAirports.find((a) => a.slug === slug);
}

export function getFeaturedAirports(count = 6): AirportRecord[] {
  return _allAirports.slice(0, count);
}

export function getRelatedAirports(slug: string, count = 4): AirportRecord[] {
  const idx = _allAirports.findIndex((a) => a.slug === slug);
  if (idx === -1) return _allAirports.slice(0, count);
  const others = _allAirports.filter((a) => a.slug !== slug);
  const start = idx % Math.max(1, others.length - count);
  return others.slice(start, start + count);
}

export function formatPrice(n: number | null): string {
  if (n === null || Number.isNaN(n)) return '暂无可靠数据';
  return Number.isInteger(n) ? `¥${n}` : `¥${n.toFixed(2).replace(/0$/, '')}`;
}
