import { STATIONS, type Station } from "../data/stations";
import { normalize } from "../utils/stringUtils";

export async function fetchStations(query: string): Promise<Station[]> {
  await new Promise((resolve) => setTimeout(resolve, 500));

  const normalizedQuery = normalize(query);

  const results = STATIONS.filter((station) => {
    const searchableText = [station.name, station.code, station.country];
    return searchableText.some((text) =>
      normalize(text).includes(normalizedQuery),
    );
  });

  return results;
}
