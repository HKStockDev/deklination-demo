import type { GrammarEntry, GrammarTopic, UserContentStore } from "./types";

const STORAGE_KEY = "deklination-user-content-v1";

const EMPTY: UserContentStore = {
  entriesByTopic: {},
  customTopics: [],
};

export function loadUserContent(): UserContentStore {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as UserContentStore;
    return {
      entriesByTopic: parsed.entriesByTopic ?? {},
      customTopics: parsed.customTopics ?? [],
    };
  } catch {
    return EMPTY;
  }
}

export function saveUserContent(store: UserContentStore): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

export function mergeTopicEntries(
  topic: GrammarTopic,
  userEntries: GrammarEntry[] | undefined,
): GrammarEntry[] {
  return [...topic.entries, ...(userEntries ?? [])];
}

export function mergeCatalog(
  seedTopics: GrammarTopic[],
  store: UserContentStore,
): GrammarTopic[] {
  const byId = new Map<string, GrammarTopic>();
  for (const topic of seedTopics) {
    byId.set(topic.id, {
      ...topic,
      entries: mergeTopicEntries(topic, store.entriesByTopic[topic.id]),
    });
  }
  for (const custom of store.customTopics) {
    byId.set(custom.id, {
      ...custom,
      entries: mergeTopicEntries(custom, store.entriesByTopic[custom.id]),
    });
  }
  return Array.from(byId.values());
}
