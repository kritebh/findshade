import rawMatches from "@/data/matches.json";
import type { BrandId, MatchRef } from "./types";

type MatchTable = Record<
  string,
  {
    equivalents: MatchRef[];
    related: MatchRef[];
  }
>;

const matches = rawMatches as MatchTable;

export function getMatches(brand: BrandId, slug: string) {
  return (
    matches[`${brand}:${slug}`] ?? {
      equivalents: [] as MatchRef[],
      related: [] as MatchRef[],
    }
  );
}
