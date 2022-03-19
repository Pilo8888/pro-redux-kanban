import { LABELS } from '../utils/labels';

export default function FilterBar({ text, label, onChange, matching, total }) {
  const isFiltering = Boolean(text) || label !== 'all';

  return (
    <div className="filter-bar">
      <input
        type="search"
        className="input filter-input"
        placeholder="Search cards…"
        value={text}
        onChange={(event) => onChange({ text: event.target.value, label })}
        aria-label="Search cards"
      />
      <select
        className="input filter-select"
        value={label}
        onChange={(event) => onChange({ text, label: event.target.value })}
        aria-label="Filter by label"
      >
        <option value="all">All labels</option>
        {LABELS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.name}
          </option>
        ))}
      </select>
      {isFiltering && (
        <>
          <span className="filter-summary">
            {matching} of {total} cards · drag is off while filtering
          </span>
          <button
            type="button"
            className="button button-ghost"
            onClick={() => onChange({ text: '', label: 'all' })}
          >
            Clear
          </button>
        </>
      )}
    </div>
  );
}
