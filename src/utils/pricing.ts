const CRORE = 10_000_000;
const LAKH = 100_000;
const ROUNDING_STEP = 10_000;

export const cityPricingOptions = [
  { id: 'delhi', label: 'Delhi', factor: 1, showrooms: 5 },
  { id: 'mumbai', label: 'Mumbai', factor: 1.04, showrooms: 4 },
  { id: 'bengaluru', label: 'Bengaluru', factor: 1.065, showrooms: 4 },
  { id: 'chennai', label: 'Chennai', factor: 1.025, showrooms: 3 },
  { id: 'hyderabad', label: 'Hyderabad', factor: 1.03, showrooms: 3 },
] as const;

export type CityPricingOption = (typeof cityPricingOptions)[number];
export type CityPricingId = CityPricingOption['id'];

export function formatIndianPrice(amount: number): string {
  if (amount >= CRORE) {
    return `₹${(amount / CRORE).toFixed(2)} Cr`;
  }

  return `₹${(amount / LAKH).toFixed(2)} Lakh`;
}

export const indianPricingNote = 'On-road price may vary depending on state, RTO charges, and insurance.';

export function getCityPricingOption(cityId: CityPricingId): CityPricingOption {
  return cityPricingOptions.find((city) => city.id === cityId) ?? cityPricingOptions[0];
}

export function getCityOnRoadPrice(baseOnRoadEstimate: number, cityId: CityPricingId): number {
  const factor = getCityPricingOption(cityId).factor;
  return Math.round((baseOnRoadEstimate * factor) / ROUNDING_STEP) * ROUNDING_STEP;
}
