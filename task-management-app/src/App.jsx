import { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import chanduLogo from './assets/chandu-developer-mark.png';
import './App.css';

const CATEGORIES = ['All', 'Study', 'Personal', 'Work'];

// crypto.randomUUID needs a secure context (https / localhost),
// so keep a safe fallback.
const makeId = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem('tasks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [filter, setFilter] = useState('All');

  // Save tasks in LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    } catch {
      // storage full or blocked - app still works in memory
    }
  }, [tasks]);

  // Add a new task
  const addTask = (text, priority, category) => {
    const trimmed = text.trim();
    if (!trimmed) return; // ignore empty tasks

    const newTask = {
      id: makeId(),
      text: trimmed,
      priority,
      category,
      completed: false,
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

  // Delete a task
  const deleteTask = (id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  // Mark task as completed / not completed
  const toggleComplete = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Filter tasks by category
  const filteredTasks =
    filter === 'All'
      ? tasks
      : tasks.filter((task) => task.category === filter);

  const pendingCount = tasks.filter((task) => !task.completed).length;

  return (
    <main className="app">
      {/* Header */}
      <header className="app-header">
        <div className="brand">
          <div className="brand-info">
            <h1>TaskBoard</h1>
          </div>
        </div>

        <p className="app-subtitle">
          Organize your work. Focus on what matters.
        </p>
      </header>

      {/* Main Task Section */}
      <section className="task-section">
        <div className="section-heading">
          <h2>My Tasks</h2>

          <span className="task-count">
            {pendingCount} pending · {tasks.length} total
          </span>
        </div>

        {/* Task Form */}
        <TaskForm onAdd={addTask} />

        {/* Category Filters */}
        <div className="filter-bar" role="group" aria-label="Filter tasks by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={filter === cat ? 'active' : ''}
              aria-pressed={filter === cat}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Task List */}
        <TaskList
          tasks={filteredTasks}
          onDelete={deleteTask}
          onToggle={toggleComplete}
        />
      </section>

      {/* Footer */}
      <footer className="app-footer">
        <img
          src={chanduLogo}
          alt="Chandu Developer"
          className="footer-logo"
        />
        <span>Designed &amp; Developed by Chandu</span>
      </footer>
    </main>
  );
}

export default App;