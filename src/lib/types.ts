export type FilterDimension = {
  key: string;
  label: string;
};

/** One row in a grammar topic — dimension values + the result form. */
export type GrammarEntry = {
  id: string;
  result: string;
  values: Record<string, string>;
};

export type GrammarTopic = {
  id: string;
  title: string;
  description: string;
  dimensions: FilterDimension[];
  entries: GrammarEntry[];
};

export type UserContentStore = {
  /** Extra entries keyed by topic id */
  entriesByTopic: Record<string, GrammarEntry[]>;
  /** User-created topics (beyond seed catalog) */
  customTopics: GrammarTopic[];
};
