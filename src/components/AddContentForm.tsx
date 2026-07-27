"use client";

import { useEffect, useState } from "react";
import type { FilterDimension, GrammarEntry } from "@/lib/types";
import { createEntryId } from "@/lib/filters";

type AddContentFormProps = {
  dimensions: FilterDimension[];
  optionsByKey: Record<string, string[]>;
  onAdd: (entry: GrammarEntry) => void;
};

export function AddContentForm({
  dimensions,
  optionsByKey,
  onAdd,
}: AddContentFormProps) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [customMode, setCustomMode] = useState<Record<string, boolean>>({});
  const [result, setResult] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  const dimensionKey = dimensions.map((d) => d.key).join("|");

  useEffect(() => {
    setValues(
      Object.fromEntries(
        dimensions.map((d) => [d.key, optionsByKey[d.key]?.[0] ?? ""]),
      ),
    );
    setCustomMode({});
    setResult("");
    setMessage(null);
  }, [dimensionKey]); // eslint-disable-line react-hooks/exhaustive-deps -- reset when topic dimensions change

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmedResult = result.trim();
    if (!trimmedResult) {
      setMessage("Bitte ein Ergebnis eingeben.");
      return;
    }
    for (const dim of dimensions) {
      if (!values[dim.key]?.trim()) {
        setMessage(`Bitte „${dim.label}“ ausfüllen.`);
        return;
      }
    }

    const entry: GrammarEntry = {
      id: createEntryId("user"),
      result: trimmedResult,
      values: Object.fromEntries(
        dimensions.map((d) => [d.key, values[d.key].trim()]),
      ),
    };
    onAdd(entry);
    setResult("");
    setMessage("Eintrag hinzugefügt — gespeichert in diesem Browser.");
  }

  return (
    <section className="add-content" aria-labelledby="add-content-title">
      <header className="add-content-header">
        <h2 id="add-content-title">Neuen Inhalt hinzufügen</h2>
        <p>
          Lehrer können neue Formen direkt ergänzen. Neue Filterwerte werden
          automatisch in der Seitenleiste sichtbar.
        </p>
      </header>

      <form className="add-content-form" onSubmit={handleSubmit}>
        <div className="add-content-grid">
          {dimensions.map((dim) => {
            const options = optionsByKey[dim.key] ?? [];
            const isCustom = customMode[dim.key];
            return (
              <label key={dim.key} className="field">
                <span>{dim.label}</span>
                {isCustom || options.length === 0 ? (
                  <input
                    type="text"
                    value={values[dim.key] ?? ""}
                    onChange={(e) =>
                      setValues((prev) => ({
                        ...prev,
                        [dim.key]: e.target.value,
                      }))
                    }
                    placeholder={`Neuer Wert für ${dim.label}`}
                  />
                ) : (
                  <select
                    value={values[dim.key] ?? ""}
                    onChange={(e) => {
                      if (e.target.value === "__custom__") {
                        setCustomMode((prev) => ({ ...prev, [dim.key]: true }));
                        setValues((prev) => ({ ...prev, [dim.key]: "" }));
                      } else {
                        setValues((prev) => ({
                          ...prev,
                          [dim.key]: e.target.value,
                        }));
                      }
                    }}
                  >
                    {options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                    <option value="__custom__">+ Neuer Wert…</option>
                  </select>
                )}
              </label>
            );
          })}

          <label className="field field-result">
            <span>Ergebnis</span>
            <input
              type="text"
              value={result}
              onChange={(e) => setResult(e.target.value)}
              placeholder="z. B. diesen _en _"
              required
            />
          </label>
        </div>

        <div className="add-content-actions">
          <button type="submit" className="btn-primary">
            Eintrag speichern
          </button>
          {message && <p className="add-content-message">{message}</p>}
        </div>
      </form>
    </section>
  );
}
