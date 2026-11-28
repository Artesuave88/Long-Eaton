import { businesses } from "$data/businesses";
import { discoverPlaces } from "$data/discover";
import postcodeData from "$data/imported/map-postcodes.json";

export type MapLocation = {
  id: string;
  title: string;
  type: "business" | "place";
  category: string;
  address: string;
  href: string;
  lat?: number;
  lng?: number;
  note: string;
};
// Public OpenStreetMap objects. Area and route pins represent a place, not an entrance.
const landmarks: Record<
  string,
  { lat: number; lng: number; note: string; source: string }
> = {
  "duchess-theatre-chatsworth-arts-centre": {
    lat: 52.895567,
    lng: -1.269414,
    note: "Venue location",
    source: "https://www.openstreetmap.org/node/3129182328",
  },
  "books-on-the-bridge": {
    lat: 52.900291,
    lng: -1.274551,
    note: "Shop location",
    source: "https://www.openstreetmap.org/way/306603599",
  },
  "long-eaton-market": {
    lat: 52.897034,
    lng: -1.270496,
    note: "Market area",
    source: "https://www.openstreetmap.org/way/51459115",
  },
  "west-park": {
    lat: 52.89661,
    lng: -1.284549,
    note: "Park area; choose an entrance before travelling",
    source: "https://www.openstreetmap.org/way/145481108",
  },
  "trent-lock": {
    lat: 52.875953,
    lng: -1.272453,
    note: "Lock area",
    source: "https://www.openstreetmap.org/way/48294889",
  },
  "erewash-canal": {
    lat: 52.897512,
    lng: -1.275441,
    note: "Canal near West Park; the route continues beyond this pin",
    source: "https://www.openstreetmap.org/way/50773939",
  },
};
const postcodes: Record<string, { lat: number; lng: number }> =
  postcodeData.postcodes;

export const mapLocations: MapLocation[] = [
  ...businesses.map((business): MapLocation => {
    const postcode = business.location
      .match(/[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}/i)?.[0]
      .toUpperCase();
    const landmark = landmarks[business.slug];
    const point = landmark ?? (postcode ? postcodes[postcode] : undefined);
    return {
      id: business.id,
      title: business.name,
      type: "business",
      category: business.category,
      address: business.location,
      href: `/businesses/${business.slug}`,
      lat: point?.lat,
      lng: point?.lng,
      note:
        landmark?.note ??
        (point
          ? `Approximate ${postcode} postcode area; check the full address`
          : "Map pin unavailable; check the listing for location details"),
    };
  }),
  ...discoverPlaces.map((place): MapLocation => ({
    id: place.id,
    title: place.title,
    type: "place",
    category: "Parks & waterside",
    address: `${place.title}, Long Eaton`,
    href: place.href,
    ...landmarks[place.slug],
  })),
];
export const directionsHref = (location: MapLocation) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(location.type === "business" ? `${location.title}, ${location.address}` : location.address)}`;
