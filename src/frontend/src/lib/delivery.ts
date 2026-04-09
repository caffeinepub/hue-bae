// Tier 1 — 1–2 days: major metro cities and surrounding areas
const NEARBY_KEYWORDS = [
  // Mumbai & surroundings
  "mumbai",
  "thane",
  "navi mumbai",
  "kalyan",
  "vasai",
  // Delhi & NCR
  "delhi",
  "new delhi",
  "noida",
  "gurgaon",
  "gurugram",
  "faridabad",
  "ghaziabad",
  // Bengaluru & surroundings
  "bengaluru",
  "bangalore",
  "electronic city",
  "whitefield",
  // Hyderabad & surroundings
  "hyderabad",
  "secunderabad",
  "cyberabad",
  // Chennai & surroundings
  "chennai",
  "tambaram",
  "avadi",
  // Kolkata & surroundings
  "kolkata",
  "calcutta",
  "howrah",
  "salt lake",
  // Pune & surroundings
  "pune",
  "pimpri",
  "chinchwad",
  // Ahmedabad & surroundings
  "ahmedabad",
  "gandhinagar",
  // Generic terms
  "metro",
  "city center",
  "downtown",
  "central",
  "local",
];

// Tier 2 — 2–3 days: tier-2 Indian cities
const MEDIUM_KEYWORDS = [
  "jaipur",
  "lucknow",
  "surat",
  "kochi",
  "cochin",
  "indore",
  "nagpur",
  "coimbatore",
  "chandigarh",
  "bhopal",
  "vadodara",
  "baroda",
  "patna",
  "visakhapatnam",
  "vizag",
  "agra",
  "varanasi",
  "banaras",
  "ludhiana",
  "amritsar",
  "meerut",
  "rajkot",
  "mysuru",
  "mysore",
  "jabalpur",
  "nashik",
  "aurangabad",
  "solapur",
  "hubli",
  "dharwad",
  "jodhpur",
  "raipur",
  "ranchi",
  "guwahati",
  "bhubaneswar",
  "madurai",
  "tiruchirappalli",
  "trichy",
  "salem",
  "tiruppur",
  "dehradun",
  "jammu",
  "kanpur",
  "allahabad",
  "prayagraj",
  "suburban",
  "outskirts",
  "district",
];

export type DeliveryTier = "nearby" | "medium" | "far";

export function getDeliveryTier(location: string): DeliveryTier {
  const lower = location.toLowerCase();
  if (NEARBY_KEYWORDS.some((kw) => lower.includes(kw))) return "nearby";
  if (MEDIUM_KEYWORDS.some((kw) => lower.includes(kw))) return "medium";
  return "far";
}

export function getDeliveryEstimate(location: string): string {
  const tier = getDeliveryTier(location);
  if (tier === "nearby") return "1–2 business days";
  if (tier === "medium") return "2–3 business days";
  return "3–5 business days";
}

export function getDeliveryLabel(location: string): string {
  const tier = getDeliveryTier(location);
  if (tier === "nearby") return "1–2 days";
  if (tier === "medium") return "2–3 days";
  return "3–5 days";
}
