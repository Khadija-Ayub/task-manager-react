import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'taskmanager_tasks';
const THEME_KEY   = 'taskmanager_theme';

// ── Seed tasks shown on first visit ──────────────────
const SEED_TASKS = [
  {
    id: '1',
    title: 'Review DSA assignment',
    description: 'Complete binary tree problems before Thursday lecture',
    category: 'Study',
    priority: 'high',
    deadline: new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0],
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Push GlamUp project to GitHub',
    description: 'Add README, .gitignore and take screenshots',
    category: 'Projects',
    priority: 'high',
    deadline: new Date(Date.now() + 1 * 86400000).toISOString().split('T')[0],
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Practice React hooks',
    description: 'Build a small counter app using useState and useEffect',
    category: 'Learning',
    priority: 'medium',
    deadline: new Date(Date.now() + 4 * 86400000).toISOString().split('T')[0],
    completed: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Update CV with new projects',
    description: 'Add task manager and gaming platform to CV projects section',
    category: 'Career',
    priority: 'medium',
    deadline: new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0],
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: '5',
    title: 'Read about SQL joins',
    description: 'INNER, LEFT, RIGHT joins — practice on Oracle Live SQL',
    category: 'Study',
    priority: 'low',
    deadline: new Date(Date.now() + 6 * 86400000).toISOString().split('T')[0],
    completed: false,
    createdAt: new Date().toISOString(),
  },
];

export const CATEGORIES = ['All', 'Study', 'Projects', 'Learning', 'Career', 'Personal', 'Other'];
export const PRIORITIES  = ['all', 'high', 'medium', 'low'];

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function useTasks() {
  // ── State ──────────────────────────────────────────
  const [tasks, setTasks]           = useState(() => loadFromStorage(STORAGE_KEY, SEED_TASKS));
  const [darkMode, setDarkMode]     = useState(() => loadFromStorage(THEME_KEY, false));
  const [searchQuery, setSearch]    = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterStatus, setFilterStatus]     = useState('all');  // all | active | completed
  const [sortBy, setSortBy]                 = useState('createdAt'); // createdAt | deadline | priority | title

  // ── Persist tasks ──────────────────────────────────
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  // ── Persist theme ──────────────────────────────────
  useEffect(() => {
    localStorage.setItem(THEME_KEY, JSON.stringify(darkMode));
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  // ── CRUD ────────────────────────────────────────────
  const addTask = useCallback((taskData) => {
    const newTask = {
      ...taskData,
      id: Date.now().toString(),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks(prev => [newTask, ...prev]);
  }, []);

  const updateTask = useCallback((id, updates) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  }, []);

  const toggleComplete = useCallback((id) => {
    setTasks(prev => prev.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  }, []);

  const clearCompleted = useCallback(() => {
    setTasks(prev => prev.filter(t => !t.completed));
  }, []);

  // ── Filtering + Sorting ────────────────────────────
  const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 };

  const filteredTasks = tasks
    .filter(t => {
      const q = searchQuery.toLowerCase();
      const matchSearch   = !q || t.title.toLowerCase().includes(q) || (t.description || '').toLowerCase().includes(q);
      const matchCat      = filterCategory === 'All' || t.category === filterCategory;
      const matchPriority = filterPriority === 'all' || t.priority === filterPriority;
      const matchStatus   = filterStatus === 'all'
                          || (filterStatus === 'active'    && !t.completed)
                          || (filterStatus === 'completed' &&  t.completed);
      return matchSearch && matchCat && matchPriority && matchStatus;
    })
    .sort((a, b) => {
      if (sortBy === 'priority')   return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
      if (sortBy === 'deadline')   return new Date(a.deadline || '9999') - new Date(b.deadline || '9999');
      if (sortBy === 'title')      return a.title.localeCompare(b.title);
      return new Date(b.createdAt) - new Date(a.createdAt); // default: newest first
    });

  // ── Statistics ─────────────────────────────────────
  const today = new Date().toDateString();
  const stats = {
    total:      tasks.length,
    completed:  tasks.filter(t => t.completed).length,
    active:     tasks.filter(t => !t.completed).length,
    overdue:    tasks.filter(t => !t.completed && t.deadline && new Date(t.deadline) < new Date()).length,
    dueToday:   tasks.filter(t => !t.completed && t.deadline && new Date(t.deadline).toDateString() === today).length,
    high:       tasks.filter(t => !t.completed && t.priority === 'high').length,
    byCategory: CATEGORIES.slice(1).map(cat => ({
      name:  cat,
      total: tasks.filter(t => t.category === cat).length,
      done:  tasks.filter(t => t.category === cat && t.completed).length,
    })).filter(c => c.total > 0),
    completionRate: tasks.length > 0
      ? Math.round((tasks.filter(t => t.completed).length / tasks.length) * 100)
      : 0,
  };

  return {
    tasks: filteredTasks,
    allTasks: tasks,
    stats,
    darkMode, setDarkMode,
    searchQuery, setSearch,
    filterCategory, setFilterCategory,
    filterPriority, setFilterPriority,
    filterStatus, setFilterStatus,
    sortBy, setSortBy,
    addTask, updateTask, deleteTask, toggleComplete, clearCompleted,
  };
}
