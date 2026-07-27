"use client";

type AppHeaderProps = {
  brand: string;
  title: string;
  description: string;
  topics: { id: string; title: string }[];
  activeTopicId: string;
  onTopicChange: (id: string) => void;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
};

export function AppHeader({
  brand,
  title,
  description,
  topics,
  activeTopicId,
  onTopicChange,
  sidebarOpen,
  onToggleSidebar,
}: AppHeaderProps) {
  return (
    <header className="app-header">
      <div className="app-header-top">
        <button
          type="button"
          className="sidebar-toggle"
          onClick={onToggleSidebar}
          aria-expanded={sidebarOpen}
          aria-controls="filter-sidebar"
          title={sidebarOpen ? "Filter ausblenden" : "Filter einblenden"}
        >
          <span className="sidebar-toggle-bars" aria-hidden>
            <span />
            <span />
            <span />
          </span>
          <span className="sidebar-toggle-label">Filter</span>
        </button>

        <p className="brand">{brand}</p>

        {topics.length > 1 && (
          <label className="topic-picker">
            <span className="topic-picker-label">Thema</span>
            <select
              value={activeTopicId}
              onChange={(e) => onTopicChange(e.target.value)}
              aria-label="Grammatikthema wählen"
            >
              {topics.map((topic) => (
                <option key={topic.id} value={topic.id}>
                  {topic.title}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      <div className="app-header-copy">
        <h1>{title}</h1>
        <p className="lede">{description}</p>
      </div>
    </header>
  );
}
