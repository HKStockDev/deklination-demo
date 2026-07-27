"use client";

import type { DeclensionEntry } from "@/lib/types";
import { formatResult } from "@/lib/filters";

type ResultsPanelProps = {
  results: DeclensionEntry[];
};

export function ResultsPanel({ results }: ResultsPanelProps) {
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
          Keine Treffer — passen Sie die Filter an.
        </p>
      ) : (
        <ul className="results-list">
          {results.map((entry) => {
            const { main, endings } = formatResult(entry.result);
            return (
              <li key={`${entry.person}-${entry.type}-${entry.case}`}>
                <article className="result-card">
                  <p className="result-value">
                    <span className="result-main">{main}</span>
                    {endings.map((ending) => (
                      <span key={ending} className="result-ending">
                        {ending}
                      </span>
                    ))}
                  </p>
                  <dl className="result-meta">
                    <div>
                      <dt>Person</dt>
                      <dd>{entry.person}</dd>
                    </div>
                    <div>
                      <dt>Beschreibung</dt>
                      <dd>{entry.type}</dd>
                    </div>
                    <div>
                      <dt>Fall</dt>
                      <dd>{entry.case}</dd>
                    </div>
                  </dl>
                </article>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
