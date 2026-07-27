"use client";

type SlicerProps = {
  title: string;
  options: readonly string[];
  selected: Set<string>;
  onToggle: (value: string) => void;
  onClear: () => void;
  onSelectAll: () => void;
};

export function Slicer({
  title,
  options,
  selected,
  onToggle,
  onClear,
  onSelectAll,
}: SlicerProps) {
  const allSelected = selected.size === 0 || selected.size === options.length;

  return (
    <section className="slicer" aria-label={title}>
      <header className="slicer-header">
        <h2>{title}</h2>
        <div className="slicer-actions">
          <button type="button" onClick={onSelectAll} title="Alle auswählen">
            Alle
          </button>
          <button type="button" onClick={onClear} title="Auswahl leeren">
            Leeren
          </button>
        </div>
      </header>
      <ul className="slicer-list">
        {options.map((option) => {
          const active = selected.size === 0 ? false : selected.has(option);
          const dimmed = selected.size > 0 && !selected.has(option);
          return (
            <li key={option}>
              <button
                type="button"
                className={`slicer-item${active ? " is-active" : ""}${dimmed ? " is-dimmed" : ""}${allSelected && selected.size === 0 ? " is-neutral" : ""}`}
                onClick={() => onToggle(option)}
                aria-pressed={selected.has(option)}
              >
                <span className="slicer-check" aria-hidden />
                <span>{option}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
