import { CATEGORIES } from '../hooks/useTasks';

export default function FilterBar({
  filterCategory, setFilterCategory,
  filterPriority, setFilterPriority,
  filterStatus,   setFilterStatus,
  sortBy,         setSortBy,
  stats,
  onClearCompleted,
}) {
  return (
    <div style={{ marginBottom: 20 }}>
      {/* Status chips */}
      <div className="toolbar" style={{ marginBottom: 10 }}>
        {[
          { key: 'all',       label: `All (${stats.total})` },
          { key: 'active',    label: `Active (${stats.active})` },
          { key: 'completed', label: `Done (${stats.completed})` },
        ].map(s => (
          <button
            key={s.key}
            className={`filter-chip ${filterStatus === s.key ? 'active' : ''}`}
            onClick={() => setFilterStatus(s.key)}
          >
            {s.label}
          </button>
        ))}

        {stats.overdue > 0 && (
          <button
            className={`filter-chip danger ${filterStatus === 'overdue' ? 'active' : ''}`}
            onClick={() => setFilterStatus(filterStatus === 'overdue' ? 'all' : 'overdue')}
          >
            ⚠ Overdue ({stats.overdue})
          </button>
        )}

        <div className="ml-auto flex gap-2 items-center">
          <label className="text-xs text-muted">Sort:</label>
          <select
            className="select-styled"
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
          >
            <option value="createdAt">Newest</option>
            <option value="deadline">Deadline</option>
            <option value="priority">Priority</option>
            <option value="title">A → Z</option>
          </select>

          {stats.completed > 0 && (
            <button
              className="btn btn-ghost"
              style={{ fontSize: '.75rem', padding: '5px 12px' }}
              onClick={onClearCompleted}
            >
              Clear done
            </button>
          )}
        </div>
      </div>

      {/* Category + Priority chips */}
      <div className="toolbar">
        <span className="text-xs text-muted" style={{ marginRight: 4 }}>Category:</span>
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            className={`filter-chip ${filterCategory === cat ? 'active' : ''}`}
            onClick={() => setFilterCategory(cat)}
          >
            {cat}
          </button>
        ))}

        <div className="divider" style={{ width: 1, height: 18, margin: '0 4px' }} />

        <span className="text-xs text-muted" style={{ marginRight: 4 }}>Priority:</span>
        {[
          { key: 'all',    label: 'All' },
          { key: 'high',   label: '🔴 High' },
          { key: 'medium', label: '🟡 Medium' },
          { key: 'low',    label: '🟢 Low' },
        ].map(p => (
          <button
            key={p.key}
            className={`filter-chip ${filterPriority === p.key ? 'active' : ''}`}
            onClick={() => setFilterPriority(p.key)}
          >
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
}
