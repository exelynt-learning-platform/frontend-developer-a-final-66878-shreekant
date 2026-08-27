import type { Country } from "@/feature/countries/types/country.types";

const API_BASE = "https://669b3f09276e45187d34eb4e.mockapi.io/api/v1";

export async function getCountries(): Promise<Country[]> {
  const response = await fetch(`${API_BASE}/country`);
  if (!response.ok) {
    throw new Error(`Failed to fetch countries (${response.status})`);
  }
  return response.json();
}
