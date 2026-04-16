import { airports } from "../data/airports";

export const searchPlacesService = (query: string) => {
  const cleanQuery = query.trim().toLowerCase();

  if (!cleanQuery) {
    return [];
  }

  const matches = airports.filter((airport) => {
    return (
      airport.code.toLowerCase().includes(cleanQuery) ||
      airport.name.toLowerCase().includes(cleanQuery) ||
      airport.city.toLowerCase().includes(cleanQuery) ||
      airport.country.toLowerCase().includes(cleanQuery)
    );
  });

  return matches.slice(0, 10);
};
