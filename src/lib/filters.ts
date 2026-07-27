import type { DeclensionEntry, FilterKey } from "./types";

export const PERSON_OPTIONS = [
  "1. Person Singular",
  "2. Person Singular",
  "3. Person Singular - Maskulin",
  "3. Person Singular - Feminin",
  "3. Person Singular - Neutrum",
  "1. Person Plural",
  "2. Person Plural",
  "3. Person Plural",
] as const;

export const TYPE_OPTIONS = [
  "01 - unbestimmter Artikel",
  "02 - bestimmter Artikel",
  "Pronomen",
] as const;

export const CASE_OPTIONS = [
  "Nominativ",
  "Akkusativ",
  "Dativ",
  "Genitiv",
] as const;

export function toggleValue(selected: Set<string>, value: string): Set<string> {
  const next = new Set(selected);
  if (next.has(value)) next.delete(value);
  else next.add(value);
  return next;
}

export function filterEntries(
  entries: DeclensionEntry[],
  persons: Set<string>,
  types: Set<string>,
  cases: Set<string>,
): DeclensionEntry[] {
  return entries.filter((entry) => {
    if (persons.size > 0 && !persons.has(entry.person)) return false;
    if (types.size > 0 && !types.has(entry.type)) return false;
    if (cases.size > 0 && !cases.has(entry.case)) return false;
    return true;
  });
}

export function formatResult(result: string): { main: string; endings: string[] } {
  const parts = result.split(/\s+/).filter(Boolean);
  if (parts.length === 1) return { main: parts[0], endings: [] };
  return { main: parts[0], endings: parts.slice(1) };
}

export const FILTER_LABELS: Record<FilterKey, string> = {
  person: "Person",
  type: "Art der Beschreibung",
  case: "Fall",
};
