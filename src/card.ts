// The tools as the server card lists them (src/index.ts). Keep the names in step with src/tools.ts.
export const TOOL_SUMMARY = [
  { name: 'list_cities', description: 'Cities, their areas and shop counts.' },
  { name: 'search_shops', description: "Shops in one city by area, name, brew method, amenity, editors' pick, open now, or near a point." },
  { name: 'get_shop', description: 'One shop: address, hours, roaster, brew methods, amenities, picks with reasons, awards, events.' },
  { name: 'get_roaster', description: 'One roaster or brand: founders, bean origins, current beans, equipment, suppliers, awards, shops.' },
  { name: 'list_awards', description: 'Competition placings and rankings won in a city, each linked to the published result.' },
  { name: 'list_events', description: 'Upcoming coffee events in a city.' },
  { name: 'list_offers', description: 'Live promotions in a city, with how to redeem each.' },
  { name: 'search', description: 'Find shops and roasters by name or area (ChatGPT deep research).' },
  { name: 'fetch', description: 'One shop or roaster by search id.' },
];
