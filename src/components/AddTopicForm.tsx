"use client";

import { useState } from "react";
import type { FilterDimension, GrammarTopic } from "@/lib/types";
import { createEntryId } from "@/lib/filters";

type AddTopicFormProps = {
  onAdd: (topic: GrammarTopic) => void;
};

const DEFAULT_DIMS: FilterDimension[] = [
  { key: "person", label: "Person" },
  { key: "type", label: "Art der Beschreibung" },
  { key: "case", label: "Fall" },
];

export function AddTopicForm({ onAdd }: AddTopicFormProps) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dimsText, setDimsText] = useState(
    DEFAULT_DIMS.map((d) => `${d.key}:${d.label}`).join("\n"),
  );
  const [message, setMessage] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setMessage("Bitte einen Titel eingeben.");
      return;
    }

    const dimensions: FilterDimension[] = dimsText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [keyPart, ...labelParts] = line.split(":");
        const key = (keyPart ?? "").trim();
        const label = labelParts.join(":").trim() || key;
        return { key, label };
      })
      .filter((d) => d.key);

    if (dimensions.length === 0) {
      setMessage("Mindestens eine Filterdimension angeben.");
      return;
    }

    const topic: GrammarTopic = {
      id: createEntryId("topic"),
      title: trimmedTitle,
      description:
        description.trim() ||
        "Neues Grammatikthema — Filter wählen und Inhalte ergänzen.",
      dimensions,
      entries: [],
    };

    onAdd(topic);
    setTitle("");
    setDescription("");
    setMessage("Thema angelegt — jetzt Einträge hinzufügen.");
    setOpen(false);
  }

  if (!open) {
    return (
      <div className="add-topic-collapsed">
        <button
          type="button"
          className="btn-ghost"
          onClick={() => setOpen(true)}
        >
          + Neues Grammatikthema
        </button>
      </div>
    );
  }

  return (
    <section className="add-topic" aria-labelledby="add-topic-title">
      <header className="add-content-header">
        <h2 id="add-topic-title">Neues Grammatikthema</h2>
        <p>
          Skalierbar: jedes Thema hat eigene Filterdimensionen (z.&nbsp;B.
          Geschlecht + Fall für Demonstrativa).
        </p>
      </header>

      <form className="add-content-form" onSubmit={handleSubmit}>
        <div className="add-content-grid">
          <label className="field field-wide">
            <span>Titel</span>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="z. B. Relativpronomen filtern"
              required
            />
          </label>
          <label className="field field-wide">
            <span>Beschreibung</span>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Kurzbeschreibung für die Kopfzeile"
            />
          </label>
          <label className="field field-wide">
            <span>Filterdimensionen (eine pro Zeile: schlüssel:Label)</span>
            <textarea
              rows={4}
              value={dimsText}
              onChange={(e) => setDimsText(e.target.value)}
              spellCheck={false}
            />
          </label>
        </div>
        <div className="add-content-actions">
          <button type="submit" className="btn-primary">
            Thema anlegen
          </button>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => setOpen(false)}
          >
            Abbrechen
          </button>
          {message && <p className="add-content-message">{message}</p>}
        </div>
      </form>
    </section>
  );
}
