"use client";

import { useQuery } from "@tanstack/react-query";
import { getCountries } from "@/feature/countries/services/country.api";

export const countryKeys = {
  all: ["countries"] as const,
};

export function useCountries() {
  return useQuery({
    queryKey: countryKeys.all,
    queryFn: getCountries,
  });
}
