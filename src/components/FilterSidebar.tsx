"use client";

import { Slicer } from "@/components/Slicer";
import type { FilterDimension } from "@/lib/types";

type FilterSidebarProps = {
  open: boolean;
  dimensions: FilterDimension[];
  optionsByKey: Record<string, string[]>;
  selected: Record<string, Set<string>>;
  onToggle: (key: string, value: string) => void;
  onClear: (key: string) => void;
  onSelectAll: (key: string) => void;
  onClose: () => void;
};

export function FilterSidebar({
  open,
  dimensions,
  optionsByKey,
  selected,
  onToggle,
  onClear,
  onSelectAll,
  onClose,
}: FilterSidebarProps) {
  return (
    <>
      <div
        className={`sidebar-backdrop${open ? " is-visible" : ""}`}
        onClick={onClose}
        aria-hidden={!open}
      />
      <aside
        id="filter-sidebar"
        className={`filter-sidebar${open ? " is-open" : ""}`}
        aria-hidden={!open}
        aria-label="Filter"
      >
        <div className="filter-sidebar-head">
          <h2>Filter</h2>
          <button
            type="button"
            className="sidebar-close"
            onClick={onClose}
            aria-label="Filter schließen"
          >
            ×
          </button>
        </div>
        <div className="filter-sidebar-body">
          {dimensions.map((dim) => (
            <Slicer
              key={dim.key}
              title={dim.label}
              options={optionsByKey[dim.key] ?? []}
              selected={selected[dim.key] ?? new Set()}
              onToggle={(value) => onToggle(dim.key, value)}
              onClear={() => onClear(dim.key)}
              onSelectAll={() => onSelectAll(dim.key)}
            />
          ))}
        </div>
      </aside>
    </>
  );
}
