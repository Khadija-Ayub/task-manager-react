import { getCategoryColor } from '../utils/helpers';

// SVG ring component
function Ring({ percentage, size = 120, stroke = 10 }) {
  const r   = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const fill = ((percentage / 100) * circ).toFixed(1);

  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle
        cx={size / 2} cy={size / 2} r={r}
        fill="none"
        stroke="var(--border)"
        strokeWidth={stroke}
      />
      <circle
        cx={size / 2} cy={size / 2} r={r}
        fill="none"
        stroke="var(--text-1)"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={`${fill} ${circ}`}
        style={{ transition: 'stroke-dasharray .6s ease' }}
      />
    </svg>
  );
}

export default function StatsView({ stats }) {
  const maxTotal = Math.max(...stats.byCategory.map(c => c.total), 1);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Stats <em>& insights</em></h1>
          <p className="page-subtitle">Overview of your productivity</p>
        </div>
      </div>

      {/* Top stat cards */}
      <div className="stats-row" style={{ marginBottom: 24 }}>
        <div className="stat-card">
          <div className="stat-label">Total Tasks</div>
          <div className="stat-value">{stats.total}</div>
          <div className="stat-sub">All time</div>
        </div>
        <div className="stat-card success">
          <div className="stat-label">Completed</div>
          <div className="stat-value">{stats.completed}</div>
          <div className="stat-sub">{stats.completionRate}% rate</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Active</div>
          <div className="stat-value">{stats.active}</div>
          <div className="stat-sub">In progress</div>
        </div>
        <div className="stat-card warning">
          <div className="stat-label">Due Today</div>
          <div className="stat-value">{stats.dueToday}</div>
          <div className="stat-sub">Needs attention</div>
        </div>
        <div className="stat-card danger">
          <div className="stat-label">Overdue</div>
          <div className="stat-value">{stats.overdue}</div>
          <div className="stat-sub">Past deadline</div>
        </div>
        <div className="stat-card danger">
          <div className="stat-label">High Priority</div>
          <div className="stat-value">{stats.high}</div>
          <div className="stat-sub">Active + urgent</div>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Completion ring */}
        <div className="card">
          <div className="card-title">Completion rate</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
            <div className="progress-ring-wrap" style={{ position: 'relative', display: 'inline-block' }}>
              <Ring percentage={stats.completionRate} size={130} stroke={12} />
              <div style={{
                position: 'absolute', inset: 0,
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center'
              }}>
                <div className="ring-val">{stats.completionRate}%</div>
                <div className="ring-lbl">done</div>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              {[
                { label: 'Completed', val: stats.completed, color: 'var(--success)' },
                { label: 'Active',    val: stats.active,    color: 'var(--info)' },
                { label: 'Overdue',   val: stats.overdue,   color: 'var(--danger)' },
              ].map(item => (
                <div key={item.label} style={{ marginBottom: 14 }}>
                  <div className="bar-header">
                    <span className="bar-name">{item.label}</span>
                    <span className="bar-count">{item.val}</span>
                  </div>
                  <div className="bar-track">
                    <div
                      className="bar-fill"
                      style={{
                        width: stats.total > 0 ? `${(item.val / stats.total) * 100}%` : '0%',
                        background: item.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Priority breakdown */}
        <div className="card">
          <div className="card-title">Priority split</div>
          {[
            { key: 'high',   label: 'High',   color: 'var(--danger)' },
            { key: 'medium', label: 'Medium', color: 'var(--warning)' },
            { key: 'low',    label: 'Low',    color: 'var(--success)' },
          ].map(p => {
            const count = stats.active > 0
              ? [p.key].filter !== undefined && 0  // placeholder
              : 0;
            return (
              <div key={p.key} style={{ marginBottom: 16 }}>
                <div className="bar-header">
                  <span className="bar-name">{p.label}</span>
                </div>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: '100%', background: p.color, opacity: .3 }} />
                </div>
              </div>
            );
          })}
          <div style={{ marginTop: 8, fontSize: '.75rem', color: 'var(--text-3)' }}>
            Focus on <strong style={{ color: 'var(--danger)' }}>{stats.high} high priority</strong> tasks first.
          </div>
        </div>
      </div>

      {/* By category */}
      {stats.byCategory.length > 0 && (
        <div className="card">
          <div className="card-title">Tasks by category</div>
          <div className="bar-list">
            {stats.byCategory.map(cat => (
              <div className="bar-item" key={cat.name}>
                <div className="bar-header">
                  <span className="bar-name" style={{ color: getCategoryColor(cat.name) }}>
                    {cat.name}
                  </span>
                  <span className="bar-count mono">{cat.done}/{cat.total}</span>
                </div>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{
                      width: `${(cat.total / maxTotal) * 100}%`,
                      background: getCategoryColor(cat.name),
                      opacity: .8,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {stats.total === 0 && (
        <div className="empty">
          <div className="empty-icon">📊</div>
          <div className="empty-title">No data yet</div>
          <div className="empty-sub">Add some tasks to see your stats here.</div>
        </div>
      )}
    </div>
  );
}
