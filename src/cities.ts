// The cities this server answers for, each with the city site its links point at.
// Adding one: its site must be live and publish /slug-history.json (every filter-city-web
// site does). Then add it here and deploy; tool descriptions pick it up from this list.

export interface CityConfig {
  /** The v3 city slug. */
  slug: string;
  name: string;
  /** The city site, canonical origin, no trailing slash (filter-city-web cities/<key>.ts). */
  siteUrl: string;
  siteName: string;
}

export const CITIES: CityConfig[] = [
  { slug: 'london', name: 'London', siteUrl: 'https://filter.coffee', siteName: 'filter' },
  { slug: 'istanbul', name: 'Istanbul', siteUrl: 'https://istanbrew.com', siteName: 'Istanbrew' },
  { slug: 'new-york', name: 'New York', siteUrl: 'https://nygrid.coffee', siteName: 'nygrid' },
  { slug: 'san-francisco', name: 'San Francisco', siteUrl: 'https://brewsf.com', siteName: 'brewSF' },
  { slug: 'bangkok', name: 'Bangkok', siteUrl: 'https://bkkbrew.com', siteName: 'bkkbrew' },
  { slug: 'chiang-mai', name: 'Chiang Mai', siteUrl: 'https://cnxbrew.com', siteName: 'cnxbrew' },
];

/** "A, B and C". */
export const listOf = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
export const CITY_NAMES = listOf(CITIES.map((c) => c.name));
/** "filter (London), Istanbrew (Istanbul), ...": the sites by the names people search for. */
export const SITE_NAMES = listOf(CITIES.map((c) => `${c.siteName} (${c.name})`));

export const CITY_SLUGS = CITIES.map((c) => c.slug) as [string, ...string[]];

export function cityConfig(slug: string): CityConfig | undefined {
  return CITIES.find((c) => c.slug === slug);
}
