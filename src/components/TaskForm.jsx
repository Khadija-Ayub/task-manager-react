import { useState, useEffect } from 'react';
import { CATEGORIES } from '../hooks/useTasks';

const EMPTY_FORM = {
  title: '',
  description: '',
  category: 'Study',
  priority: 'medium',
  deadline: '',
};

export default function TaskForm({ onSubmit, onClose, initialData = null }) {
  const [form, setForm] = useState(initialData
    ? { ...EMPTY_FORM, ...initialData }
    : EMPTY_FORM
  );
  const [errors, setErrors] = useState({});

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const set = (field, value) => {
    setForm(f => ({ ...f, [field]: value }));
    if (errors[field]) setErrors(e => ({ ...e, [field]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Title is required.';
    if (form.title.length > 120) errs.title = 'Title too long (max 120 chars).';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSubmit({ ...form, title: form.title.trim(), description: form.description.trim() });
    onClose();
  };

  const editing = !!initialData;

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="flex items-center justify-between" style={{ marginBottom: 20 }}>
          <h2 className="modal-title" style={{ margin: 0 }}>
            {editing ? 'Edit task' : 'New task'}
          </h2>
          <button className="btn-icon" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Title */}
          <div className="form-group">
            <label className="form-label">Task title *</label>
            <input
              className="form-input"
              style={errors.title ? { borderColor: 'var(--danger)' } : {}}
              value={form.title}
              onChange={e => set('title', e.target.value)}
              placeholder="What needs to be done?"
              autoFocus
            />
            {errors.title && (
              <span style={{ fontSize: '.72rem', color: 'var(--danger)' }}>{errors.title}</span>
            )}
          </div>

          {/* Description */}
          <div className="form-group">
            <label className="form-label">Description <span className="text-muted">(optional)</span></label>
            <textarea
              className="form-textarea"
              value={form.description}
              onChange={e => set('description', e.target.value)}
              placeholder="Add details, notes, or context…"
            />
          </div>

          {/* Category + Deadline */}
          <div className="form-row">
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Category</label>
              <select
                className="form-select"
                value={form.category}
                onChange={e => set('category', e.target.value)}
              >
                {CATEGORIES.slice(1).map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Deadline <span className="text-muted">(optional)</span></label>
              <input
                type="date"
                className="form-input"
                value={form.deadline}
                onChange={e => set('deadline', e.target.value)}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
          </div>

          {/* Priority */}
          <div className="form-group">
            <label className="form-label">Priority</label>
            <div className="priority-selector">
              {['high', 'medium', 'low'].map(p => (
                <button
                  key={p}
                  type="button"
                  className={`priority-option ${p} ${form.priority === p ? 'selected' : ''}`}
                  onClick={() => set('priority', p)}
                >
                  {p === 'high' ? '🔴' : p === 'medium' ? '🟡' : '🟢'} {p.charAt(0).toUpperCase() + p.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2 mt-3" style={{ justifyContent: 'flex-end' }}>
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">
              {editing ? '✓ Save changes' : '+ Add task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
