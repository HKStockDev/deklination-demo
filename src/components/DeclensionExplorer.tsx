"use client";

import { useEffect, useMemo, useState } from "react";
import seedTopics from "@/data/topics.json";
import { AppHeader } from "@/components/AppHeader";
import { FilterSidebar } from "@/components/FilterSidebar";
import { ResultsPanel } from "@/components/ResultsPanel";
import { AddContentForm } from "@/components/AddContentForm";
import { AddTopicForm } from "@/components/AddTopicForm";
import {
  emptySelectionMap,
  filterEntries,
  optionsForDimension,
  toggleValue,
} from "@/lib/filters";
import {
  loadUserContent,
  mergeCatalog,
  saveUserContent,
} from "@/lib/storage";
import type {
  GrammarEntry,
  GrammarTopic,
  UserContentStore,
} from "@/lib/types";

const SEED = seedTopics as GrammarTopic[];

export function DeclensionExplorer() {
  const [store, setStore] = useState<UserContentStore>({
    entriesByTopic: {},
    customTopics: [],
  });
  const [hydrated, setHydrated] = useState(false);
  const [topicId, setTopicId] = useState(SEED[0]?.id ?? "");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selected, setSelected] = useState<Record<string, Set<string>>>({});

  useEffect(() => {
    const loaded = loadUserContent();
    setStore(loaded);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveUserContent(store);
  }, [store, hydrated]);

  const catalog = useMemo(() => mergeCatalog(SEED, store), [store]);
  const topic = catalog.find((t) => t.id === topicId) ?? catalog[0];

  useEffect(() => {
    const current = catalog.find((t) => t.id === topicId) ?? catalog[0];
    if (!current) return;
    setSelected(emptySelectionMap(current.dimensions));
    // Reset filters only when switching topics
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topicId]);

  const optionsByKey = useMemo(() => {
    if (!topic) return {};
    return Object.fromEntries(
      topic.dimensions.map((dim) => [
        dim.key,
        optionsForDimension(topic.entries, dim.key),
      ]),
    );
  }, [topic]);

  const results = useMemo(() => {
    if (!topic) return [];
    return filterEntries(topic.entries, topic.dimensions, selected);
  }, [topic, selected]);

  const userEntryIds = useMemo(() => {
    if (!topic) return new Set<string>();
    const userIds = new Set(
      (store.entriesByTopic[topic.id] ?? []).map((e) => e.id),
    );
    // custom topics' seed entries are also user-owned
    if (store.customTopics.some((t) => t.id === topic.id)) {
      for (const e of topic.entries) userIds.add(e.id);
    }
    return userIds;
  }, [store, topic]);

  if (!topic) {
    return <p className="hint">Kein Grammatikthema vorhanden.</p>;
  }

  function persist(next: UserContentStore) {
    setStore(next);
  }

  function handleAddEntry(entry: GrammarEntry) {
    const list = store.entriesByTopic[topic.id] ?? [];
    persist({
      ...store,
      entriesByTopic: {
        ...store.entriesByTopic,
        [topic.id]: [...list, entry],
      },
    });
  }

  function handleDeleteEntry(id: string) {
    const list = store.entriesByTopic[topic.id] ?? [];
    const nextList = list.filter((e) => e.id !== id);
    const nextCustom = store.customTopics.map((t) =>
      t.id === topic.id
        ? { ...t, entries: t.entries.filter((e) => e.id !== id) }
        : t,
    );
    persist({
      ...store,
      customTopics: nextCustom,
      entriesByTopic: {
        ...store.entriesByTopic,
        [topic.id]: nextList,
      },
    });
  }

  function handleAddTopic(newTopic: GrammarTopic) {
    persist({
      ...store,
      customTopics: [...store.customTopics, newTopic],
    });
    setTopicId(newTopic.id);
  }

  return (
    <div className={`app-shell${sidebarOpen ? " sidebar-open" : ""}`}>
      <AppHeader
        brand="Deklination"
        title={topic.title}
        description={topic.description}
        topics={catalog.map((t) => ({ id: t.id, title: t.title }))}
        activeTopicId={topic.id}
        onTopicChange={setTopicId}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((v) => !v)}
      />

      <div className="app-body">
        <FilterSidebar
          open={sidebarOpen}
          dimensions={topic.dimensions}
          optionsByKey={optionsByKey}
          selected={selected}
          onToggle={(key, value) =>
            setSelected((prev) => ({
              ...prev,
              [key]: toggleValue(prev[key] ?? new Set(), value),
            }))
          }
          onClear={(key) =>
            setSelected((prev) => ({ ...prev, [key]: new Set() }))
          }
          onSelectAll={(key) =>
            setSelected((prev) => ({
              ...prev,
              [key]: new Set(optionsByKey[key] ?? []),
            }))
          }
          onClose={() => setSidebarOpen(false)}
        />

        <main className="app-main">
          <ResultsPanel
            results={results}
            dimensions={topic.dimensions}
            userEntryIds={userEntryIds}
            onDeleteUserEntry={handleDeleteEntry}
          />

          <AddContentForm
            dimensions={topic.dimensions}
            optionsByKey={optionsByKey}
            onAdd={handleAddEntry}
          />

          <AddTopicForm onAdd={handleAddTopic} />

          <p className="hint">
            Tipp: Mehrfachauswahl wie Excel-Slicer — leere Auswahl = alle Werte.
            Eigene Einträge und Themen bleiben in diesem Browser gespeichert.
          </p>
        </main>
      </div>
    </div>
  );
}
