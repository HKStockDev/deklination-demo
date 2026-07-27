"use client";

import { useMemo, useState } from "react";
import declensions from "@/data/declensions.json";
import { Slicer } from "@/components/Slicer";
import { ResultsPanel } from "@/components/ResultsPanel";
import {
  CASE_OPTIONS,
  PERSON_OPTIONS,
  TYPE_OPTIONS,
  filterEntries,
  toggleValue,
} from "@/lib/filters";
import type { DeclensionEntry } from "@/lib/types";

const DATA = declensions as DeclensionEntry[];

export function DeclensionExplorer() {
  const [persons, setPersons] = useState<Set<string>>(
    () => new Set(["3. Person Singular - Maskulin"]),
  );
  const [types, setTypes] = useState<Set<string>>(
    () => new Set(["01 - unbestimmter Artikel"]),
  );
  const [cases, setCases] = useState<Set<string>>(() => new Set(["Akkusativ"]));

  const results = useMemo(
    () => filterEntries(DATA, persons, types, cases),
    [persons, types, cases],
  );

  return (
    <div className="explorer">
      <div className="slicer-grid">
        <Slicer
          title="Person"
          options={PERSON_OPTIONS}
          selected={persons}
          onToggle={(value) => setPersons((prev) => toggleValue(prev, value))}
          onClear={() => setPersons(new Set())}
          onSelectAll={() => setPersons(new Set(PERSON_OPTIONS))}
        />
        <Slicer
          title="Art der Beschreibung"
          options={TYPE_OPTIONS}
          selected={types}
          onToggle={(value) => setTypes((prev) => toggleValue(prev, value))}
          onClear={() => setTypes(new Set())}
          onSelectAll={() => setTypes(new Set(TYPE_OPTIONS))}
        />
        <Slicer
          title="Fall"
          options={CASE_OPTIONS}
          selected={cases}
          onToggle={(value) => setCases((prev) => toggleValue(prev, value))}
          onClear={() => setCases(new Set())}
          onSelectAll={() => setCases(new Set(CASE_OPTIONS))}
        />
      </div>

      <ResultsPanel results={results} />

      <p className="hint">
        Tipp: Mehrfachauswahl wie Excel-Slicer — leere Auswahl = alle Werte.
        Neue Einträge einfach in{" "}
        <code>src/data/declensions.json</code> ergänzen.
      </p>
    </div>
  );
}
