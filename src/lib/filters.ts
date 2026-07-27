import type { FilterDimension, GrammarEntry } from "./types";

export function toggleValue(selected: Set<string>, value: string): Set<string> {
  const next = new Set(selected);
  if (next.has(value)) next.delete(value);
  else next.add(value);
  return next;
}

export function optionsForDimension(
  entries: GrammarEntry[],
  key: string,
): string[] {
  const seen = new Set<string>();
  const options: string[] = [];
  for (const entry of entries) {
    const value = entry.values[key];
    if (value && !seen.has(value)) {
      seen.add(value);
      options.push(value);
    }
  }
  return options;
}

export function emptySelectionMap(
  dimensions: FilterDimension[],
): Record<string, Set<string>> {
  return Object.fromEntries(dimensions.map((d) => [d.key, new Set<string>()]));
}

export function filterEntries(
  entries: GrammarEntry[],
  dimensions: FilterDimension[],
  selected: Record<string, Set<string>>,
): GrammarEntry[] {
  return entries.filter((entry) =>
    dimensions.every((dim) => {
      const sel = selected[dim.key];
      if (!sel || sel.size === 0) return true;
      return sel.has(entry.values[dim.key] ?? "");
    }),
  );
}

export function formatResult(result: string): {
  main: string;
  endings: string[];
} {
  const parts = result.split(/\s+/).filter(Boolean);
  if (parts.length === 1) return { main: parts[0], endings: [] };
  return { main: parts[0], endings: parts.slice(1) };
}

export function createEntryId(prefix = "user"): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
