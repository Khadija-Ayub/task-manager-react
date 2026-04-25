# ✅ TaskFlow — React Task Manager

> A full-featured, single-page task management application built with React.js. Supports task creation with priorities, deadlines, and categories — plus filtering, search, dark mode, a statistics dashboard, and persistent localStorage.

---

## 📸 Screenshots

| Light Mode | Dark Mode | Stats Dashboard |
|---|---|---|
| ![Light](screenshots/light.png) | ![Dark](screenshots/dark.png) | ![Stats](screenshots/stats.png) |

---

## ✨ Features

- ✅ Create, edit, and delete tasks with title, description, category, priority, and deadline
- ✅ Mark tasks complete / incomplete with one click
- ✅ Priority levels — High 🔴, Medium 🟡, Low 🟢 with colour-coded indicators
- ✅ Deadline tracking — overdue, due today, due soon labels auto-calculated
- ✅ 6 categories — Study, Projects, Learning, Career, Personal, Other
- ✅ Search tasks by title or description in real time
- ✅ Filter by status (All / Active / Completed / Overdue)
- ✅ Filter by category and priority
- ✅ Sort by newest, deadline, priority, or A→Z
- ✅ Statistics dashboard — completion ring, category bars, priority breakdown
- ✅ Dark mode toggle — preference saved across sessions
- ✅ Sidebar navigation with live task counts
- ✅ Toast notifications for every action
- ✅ All data persisted to **localStorage** — no backend needed
- ✅ Keyboard shortcut: `Escape` closes any open modal

---

## 🛠️ Tech Stack

| Technology | Usage |
|------------|-------|
| React 18 | UI framework (functional components + hooks) |
| JavaScript (ES6+) | Core logic |
| CSS3 | Custom styling, CSS variables, animations |
| localStorage API | Client-side data persistence |
| Google Fonts | Fraunces (display) + DM Sans (body) + DM Mono |

**No external UI libraries. No Redux. No backend.**

---

## 🗂️ Project Structure

```
task-manager-react/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── TaskCard.jsx       ← Individual task card with edit/delete
│   │   ├── TaskForm.jsx       ← Add/edit modal with validation
│   │   ├── FilterBar.jsx      ← Status, category, priority filters
│   │   ├── StatsView.jsx      ← Dashboard with SVG ring + bar charts
│   │   └── Toast.jsx          ← Toast notification system
│   ├── hooks/
│   │   └── useTasks.js        ← Custom hook: all state + localStorage logic
│   ├── utils/
│   │   └── helpers.js         ← Date formatting, deadline labels, colors
│   ├── styles/
│   │   └── global.css         ← Full design system with CSS variables
│   ├── App.jsx                ← Root component + layout
│   └── index.js               ← React entry point
├── .gitignore
├── package.json
└── README.md
```

---

## ⚙️ Setup & Installation

### Requirements
- Node.js 16+ installed
- npm or yarn

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/task-manager-react.git
   cd task-manager-react
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

---

## 🔑 Key Technical Highlights

### Custom Hook — `useTasks.js`
All task state, localStorage persistence, filtering, sorting, and statistics live inside a single custom hook. This separates business logic from UI components — a real-world React pattern.

```js
const { tasks, stats, addTask, toggleComplete, ... } = useTasks();
```

### localStorage Persistence
Tasks and theme preference are automatically saved and loaded:
```js
useEffect(() => {
  localStorage.setItem('taskmanager_tasks', JSON.stringify(tasks));
}, [tasks]);
```

### CSS Variables for Theming
Light and dark mode are implemented using CSS custom properties on the `data-theme` attribute — no library needed:
```css
:root[data-theme="dark"]  { --bg: #111110; --text-1: #f0f0ed; }
:root[data-theme="light"] { --bg: #fafaf9; --text-1: #1a1a18; }
```

---

## 🙋‍♀️ Author

**Khadija Ayub**
- GitHub: [@Khadija-Ayub](https://github.com/Khadija-Ayub)
- Email: khadijaayub19@gmail.com

---

## 📄 License

This project is for academic and portfolio purposes.
