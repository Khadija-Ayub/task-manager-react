// ── Date helpers ──────────────────────────────────────
export function formatDate(dateStr) {
  if (!dateStr) return null;
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-PK', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function daysUntil(dateStr) {
  if (!dateStr) return null;
  const today    = new Date(); today.setHours(0,0,0,0);
  const deadline = new Date(dateStr + 'T00:00:00');
  const diff     = Math.ceil((deadline - today) / 86400000);
  return diff;
}

export function deadlineLabel(dateStr) {
  if (!dateStr) return null;
  const d = daysUntil(dateStr);
  if (d < 0)  return { text: `${Math.abs(d)}d overdue`, status: 'overdue' };
  if (d === 0) return { text: 'Due today',               status: 'today'   };
  if (d === 1) return { text: 'Due tomorrow',            status: 'soon'    };
  if (d <= 3)  return { text: `${d} days left`,          status: 'soon'    };
  return              { text: `${d} days left`,          status: 'fine'    };
}

// ── Priority helpers ──────────────────────────────────
export const PRIORITY_CONFIG = {
  high:   { label: 'High',   color: '#ef4444', bg: '#fef2f2', dot: '🔴' },
  medium: { label: 'Medium', color: '#f59e0b', bg: '#fffbeb', dot: '🟡' },
  low:    { label: 'Low',    color: '#10b981', bg: '#ecfdf5', dot: '🟢' },
};

// ── Category colours ──────────────────────────────────
export const CATEGORY_COLORS = {
  Study:    '#6366f1',
  Projects: '#ec4899',
  Learning: '#8b5cf6',
  Career:   '#0ea5e9',
  Personal: '#f97316',
  Other:    '#64748b',
};

export function getCategoryColor(cat) {
  return CATEGORY_COLORS[cat] || '#64748b';
}

// ── ID generator ──────────────────────────────────────
export const uid = () => Math.random().toString(36).slice(2, 9);
