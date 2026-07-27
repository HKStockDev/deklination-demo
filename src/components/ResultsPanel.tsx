"use client";

import type { FilterDimension, GrammarEntry } from "@/lib/types";
import { formatResult } from "@/lib/filters";

type ResultsPanelProps = {
  results: GrammarEntry[];
  dimensions: FilterDimension[];
  userEntryIds: Set<string>;
  onDeleteUserEntry?: (id: string) => void;
};

export function ResultsPanel({
  results,
  dimensions,
  userEntryIds,
  onDeleteUserEntry,
}: ResultsPanelProps) {
  return (
    <section className="results" aria-live="polite">
      <header className="results-header">
        <h2>Ergebnis</h2>
        <span className="results-count">
          {results.length} {results.length === 1 ? "Treffer" : "Treffer"}
        </span>
      </header>

      {results.length === 0 ? (
        <p className="results-empty">
          Keine Treffer — passen Sie die Filter an oder fügen Sie Inhalte hinzu.
        </p>
      ) : (
        <ul className="results-list">
          {results.map((entry) => {
            const { main, endings } = formatResult(entry.result);
            const isUser = userEntryIds.has(entry.id);
            return (
              <li key={entry.id}>
                <article className="result-card">
                  <p className="result-value">
                    <span className="result-main">{main}</span>
                    {endings.map((ending) => (
                      <span key={ending} className="result-ending">
                        {ending}
                      </span>
                    ))}
                    {isUser && <span className="result-badge">Neu</span>}
                  </p>
                  <dl className="result-meta">
                    {dimensions.map((dim) => (
                      <div key={dim.key}>
                        <dt>{dim.label}</dt>
                        <dd>{entry.values[dim.key]}</dd>
                      </div>
                    ))}
                  </dl>
                  {isUser && onDeleteUserEntry && (
                    <button
                      type="button"
                      className="result-delete"
                      onClick={() => onDeleteUserEntry(entry.id)}
                      title="Eintrag entfernen"
                    >
                      Entfernen
                    </button>
                  )}
                </article>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
