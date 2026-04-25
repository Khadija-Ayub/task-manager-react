import { useState } from 'react';
import { deadlineLabel, formatDate, getCategoryColor } from '../utils/helpers';
import TaskForm from './TaskForm';

export default function TaskCard({ task, onToggle, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false);

  const dl    = task.deadline ? deadlineLabel(task.deadline) : null;
  const catColor = getCategoryColor(task.category);

  const deadlineClass = dl ? {
    fine:    'tag-deadline-fine',
    soon:    'tag-deadline-soon',
    today:   'tag-deadline-today',
    overdue: 'tag-deadline-overdue',
  }[dl.status] : '';

  return (
    <>
      <div className={`task-card ${task.priority} ${task.completed ? 'done' : ''}`}>
        {/* Checkbox */}
        <button
          className={`task-check ${task.completed ? 'checked' : ''}`}
          onClick={() => onToggle(task.id)}
          aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
          title={task.completed ? 'Mark incomplete' : 'Mark complete'}
        />

        {/* Body */}
        <div className="task-body">
          <div className="task-title">{task.title}</div>
          {task.description && (
            <div className="task-desc">{task.description}</div>
          )}
          <div className="task-meta">
            {/* Category */}
            <span
              className="tag tag-category"
              style={{ color: catColor, borderColor: catColor + '40', background: catColor + '12' }}
            >
              {task.category}
            </span>

            {/* Deadline */}
            {dl && (
              <span className={`tag ${deadlineClass}`}>
                📅 {dl.text}
              </span>
            )}

            {/* Created */}
            <span className="text-xs text-muted" style={{ marginLeft: 2 }}>
              Added {formatDate(task.createdAt?.split('T')[0])}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="task-actions">
          <button
            className="btn-icon"
            onClick={() => setEditing(true)}
            title="Edit task"
          >
            ✏️
          </button>
          <button
            className="btn-icon danger"
            onClick={() => onDelete(task.id)}
            title="Delete task"
          >
            🗑
          </button>
        </div>
      </div>

      {editing && (
        <TaskForm
          initialData={task}
          onSubmit={(data) => onUpdate(task.id, data)}
          onClose={() => setEditing(false)}
        />
      )}
    </>
  );
}
