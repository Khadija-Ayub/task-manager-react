import { useState } from 'react';
import useTasks, { CATEGORIES } from './hooks/useTasks';
import TaskCard from './components/TaskCard';
import TaskForm from './components/TaskForm';
import FilterBar from './components/FilterBar';
import StatsView from './components/StatsView';
import { useToast, ToastContainer } from './components/Toast';
import { getCategoryColor } from './utils/helpers';
import './styles/global.css';

export default function App() {
  const {
    tasks, allTasks, stats,
    darkMode, setDarkMode,
    searchQuery, setSearch,
    filterCategory, setFilterCategory,
    filterPriority, setFilterPriority,
    filterStatus,   setFilterStatus,
    sortBy,         setSortBy,
    addTask, updateTask, deleteTask, toggleComplete, clearCompleted,
  } = useTasks();

  const [view, setView]         = useState('tasks');   // 'tasks' | 'stats'
  const [showForm, setShowForm] = useState(false);
  const { toasts, toast }       = useToast();

  // Handlers with toast feedback
  const handleAdd = (data) => {
    addTask(data);
    toast('✓ Task added');
  };

  const handleDelete = (id) => {
    deleteTask(id);
    toast('Task deleted');
  };

  const handleToggle = (id) => {
    const task = allTasks.find(t => t.id === id);
    toggleComplete(id);
    toast(task?.completed ? 'Marked active' : '✓ Task completed!');
  };

  const handleClearCompleted = () => {
    clearCompleted();
    toast('Completed tasks cleared');
  };

  return (
    <div className="app-wrapper">
      {/* ── SIDEBAR ─────────────────────────────────── */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-wordmark">Task<span>Flow</span></div>
          <div className="logo-sub">Personal task manager</div>
        </div>

        {/* Main nav */}
        <div className="sidebar-section">
          <div className="sidebar-section-label">Views</div>
          <button
            className={`nav-btn ${view === 'tasks' ? 'active' : ''}`}
            onClick={() => { setView('tasks'); setFilterStatus('all'); setFilterCategory('All'); }}
          >
            ☰ All Tasks
            <span className="nav-count">{stats.total}</span>
          </button>
          <button
            className={`nav-btn ${view === 'tasks' && filterStatus === 'active' ? 'active' : ''}`}
            onClick={() => { setView('tasks'); setFilterStatus('active'); }}
          >
            ⚡ Active
            <span className="nav-count">{stats.active}</span>
          </button>
          <button
            className={`nav-btn ${view === 'tasks' && filterStatus === 'completed' ? 'active' : ''}`}
            onClick={() => { setView('tasks'); setFilterStatus('completed'); }}
          >
            ✓ Completed
            <span className="nav-count">{stats.completed}</span>
          </button>
          {stats.overdue > 0 && (
            <button
              className="nav-btn"
              style={{ color: 'var(--danger)' }}
              onClick={() => { setView('tasks'); setFilterStatus('overdue'); }}
            >
              ⚠ Overdue
              <span className="nav-count" style={{ color: 'var(--danger)' }}>{stats.overdue}</span>
            </button>
          )}
          <button
            className={`nav-btn ${view === 'stats' ? 'active' : ''}`}
            onClick={() => setView('stats')}
          >
            📊 Stats
          </button>
        </div>

        {/* Categories */}
        <div className="sidebar-section">
          <div className="sidebar-section-label">Categories</div>
          {CATEGORIES.map(cat => {
            const count = cat === 'All'
              ? stats.total
              : allTasks.filter(t => t.category === cat).length;
            if (cat !== 'All' && count === 0) return null;
            return (
              <button
                key={cat}
                className={`nav-btn ${filterCategory === cat && view === 'tasks' ? 'active' : ''}`}
                onClick={() => { setView('tasks'); setFilterCategory(cat); }}
              >
                {cat !== 'All' && (
                  <span style={{
                    width: 8, height: 8, borderRadius: '50%',
                    background: getCategoryColor(cat),
                    display: 'inline-block', flexShrink: 0
                  }} />
                )}
                {cat}
                <span className="nav-count">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Bottom controls */}
        <div className="sidebar-bottom">
          <div className="flex items-center justify-between" style={{ padding: '8px 10px' }}>
            <span className="text-sm text-muted">
              {darkMode ? '🌙 Dark' : '☀️ Light'}
            </span>
            <button
              className={`theme-toggle ${darkMode ? 'dark' : ''}`}
              onClick={() => setDarkMode(d => !d)}
              aria-label="Toggle dark mode"
            />
          </div>
          <div style={{ padding: '4px 10px', fontSize: '.7rem', color: 'var(--text-3)' }}>
            Data saved locally in your browser
          </div>
        </div>
      </aside>

      {/* ── MAIN ────────────────────────────────────── */}
      <div className="main">
        {/* Topbar */}
        <header className="topbar">
          <div className="search-wrapper">
            <span className="search-icon">🔍</span>
            <input
              className="search-input"
              placeholder="Search tasks…"
              value={searchQuery}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="topbar-actions">
            {stats.dueToday > 0 && (
              <span className="tag" style={{
                background: '#fff7ed', color: '#9a3412',
                border: '1px solid #fed7aa', fontSize: '.76rem', padding: '4px 10px'
              }}>
                📅 {stats.dueToday} due today
              </span>
            )}
            <button
              className="btn btn-primary"
              onClick={() => setShowForm(true)}
            >
              + New task
            </button>
          </div>
        </header>

        {/* Content */}
        <div className="content">
          {view === 'stats' ? (
            <StatsView stats={stats} />
          ) : (
            <>
              <div className="page-header">
                <div>
                  <h1 className="page-title">
                    {filterStatus === 'active'    ? 'Active ' : ''}
                    {filterStatus === 'completed' ? 'Completed ' : ''}
                    {filterStatus === 'overdue'   ? <><span style={{color:'var(--danger)'}}>Overdue</span> </> : ''}
                    {filterCategory !== 'All'
                      ? <><em>{filterCategory}</em> tasks</>
                      : filterStatus === 'all' ? <>Your <em>tasks</em></> : 'tasks'
                    }
                  </h1>
                  <p className="page-subtitle">
                    {tasks.length === 0
                      ? 'Nothing here'
                      : `${tasks.length} task${tasks.length !== 1 ? 's' : ''}`
                    }
                    {searchQuery && ` matching "${searchQuery}"`}
                  </p>
                </div>
                <button className="btn btn-primary" onClick={() => setShowForm(true)}>
                  + New task
                </button>
              </div>

              {/* Filters */}
              <FilterBar
                filterCategory={filterCategory} setFilterCategory={setFilterCategory}
                filterPriority={filterPriority} setFilterPriority={setFilterPriority}
                filterStatus={filterStatus}     setFilterStatus={setFilterStatus}
                sortBy={sortBy}                 setSortBy={setSortBy}
                stats={stats}
                onClearCompleted={handleClearCompleted}
              />

              {/* Task list */}
              {tasks.length > 0 ? (
                <div className="task-list">
                  {tasks.map(task => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onToggle={handleToggle}
                      onDelete={handleDelete}
                      onUpdate={updateTask}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty">
                  <div className="empty-icon">
                    {searchQuery ? '🔍' : filterStatus === 'completed' ? '✓' : '📝'}
                  </div>
                  <div className="empty-title">
                    {searchQuery
                      ? 'No tasks match your search'
                      : filterStatus === 'completed'
                      ? 'No completed tasks yet'
                      : 'No tasks here'}
                  </div>
                  <div className="empty-sub" style={{ marginBottom: 16 }}>
                    {searchQuery
                      ? 'Try different keywords'
                      : 'Create a task to get started'}
                  </div>
                  {!searchQuery && (
                    <button className="btn btn-primary" onClick={() => setShowForm(true)}>
                      + Add your first task
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* ── MODALS ──────────────────────────────────── */}
      {showForm && (
        <TaskForm
          onSubmit={handleAdd}
          onClose={() => setShowForm(false)}
        />
      )}

      {/* ── TOASTS ──────────────────────────────────── */}
      <ToastContainer toasts={toasts} />
    </div>
  );
}
