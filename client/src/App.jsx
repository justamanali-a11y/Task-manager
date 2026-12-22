
import { useEffect, useState } from "react";
import {
  Routes,
  Route,
  Link,
  NavLink,
} from "react-router-dom";

import {
  Plus,
  Search,
  LayoutDashboard,
  ListTodo,
  Users,
  Settings,
  Moon,
  Sun,
} from "lucide-react";

import toast from "react-hot-toast";
import "./App.css";

import ToastProvider from "./components/ToastProvider";
import DashboardStats from "./components/DashboardStats";
import TaskCard from "./components/TaskCard";
import TaskForm from "./components/TaskForm";
import DailyProgressChart from "./components/DailyProgressChart";
import AssigneeOverview from "./components/AssigneeOverview";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "./services/taskService";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("task-manager-theme") || "light";
  });

  const [form, setForm] = useState({
    title: "",
    description: "",
    assigned_to: "",
    status: "Pending",
    priority: "Medium",
  });

  // Save theme preference
  useEffect(() => {
    localStorage.setItem("task-manager-theme", theme);
  }, [theme]);

  // Fetch tasks
  const fetchTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (error) {
      toast.error("Could not connect to server!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Reset form
  const resetForm = () => {
    setForm({
      title: "",
      description: "",
      assigned_to: "",
      status: "Pending",
      priority: "Medium",
    });

    setEditingId(null);
    setShowForm(false);
  };

  // Create and Update
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await updateTask(editingId, form);
        toast.success("Task updated successfully!");
      } else {
        await createTask(form);
        toast.success("Task created successfully!");
      }

      resetForm();
      await fetchTasks();
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Edit task
  const handleEdit = (task) => {
    setForm({
      title: task.title || "",
      description: task.description || "",
      assigned_to: task.assigned_to || "",
      status: task.status,
      priority: task.priority,
    });

    setEditingId(task.id);
    setShowForm(true);
  };

  // Delete task
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
      await deleteTask(id);
      toast.success("Task deleted successfully!");
      await fetchTasks();
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Search and Filter
  const filteredTasks = tasks.filter((task) => {
    const searchText = search.toLowerCase();

    const matchesSearch = [
      task.title,
      task.description,
      task.assigned_to,
    ].some((value) =>
      String(value || "").toLowerCase().includes(searchText)
    );

    const matchesFilter =
      filter === "All" || task.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className={`app-shell ${theme === "dark" ? "theme-dark" : ""}`}>
      <ToastProvider />

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon">
            <ListTodo size={22} />
          </div>
          <div>
            <h2>TaskFlow</h2>
            <span>Management</span>
          </div>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="sidebar-nav">
          <NavLink to="/" end>
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink to="/tasks">
            <ListTodo size={19} />
            <span>All Tasks</span>
          </NavLink>

          <NavLink to="/teams">
            <Users size={19} />
            <span>Teams</span>
          </NavLink>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-label">PREFERENCES</div>

          <NavLink to="/settings" className="settings-link">
            <Settings size={19} />
            <span>Settings</span>
          </NavLink>

          <div className="sidebar-footer">
            <span className="footer-dot" />
            <span>TaskFlow Workspace</span>
          </div>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="workspace">
        <header className="topbar">
          <div>
            <h1>Task Manager</h1>
            <p>Manage your daily tasks easily.</p>
          </div>

          <div className="header-actions">
            <button
              className="theme-toggle"
              onClick={() =>
                setTheme(theme === "light" ? "dark" : "light")
              }
              title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              aria-label="Toggle theme"
            >
              {theme === "light" ? (
                <Moon size={19} />
              ) : (
                <Sun size={19} />
              )}
            </button>

            <button
              className="primary-btn"
              onClick={() => {
                resetForm();
                setShowForm(true);
              }}
            >
              <Plus size={18} />
              Add Task
            </button>
          </div>
        </header>

        <main className="main-content container">
          <Routes>
            {/* Dashboard */}
            <Route
              path="/"
              element={
                <section className="dashboard-page">
                  <div className="page-heading">
                    <h2>Dashboard Overview</h2>
                    <p>Welcome back! Here's your task summary.</p>
                  </div>

                  <DashboardStats tasks={tasks} />
                  <DailyProgressChart tasks={tasks} />
                  <AssigneeOverview tasks={tasks} />
                </section>
              }
            />

            {/* All Tasks */}
            <Route
              path="/tasks"
              element={
                <section className="task-section">
                  <div className="section-heading">
                    <h2>All Tasks</h2>
                    <p>Manage and track all your tasks.</p>
                  </div>

                  <div className="toolbar">
                    <div className="search-box">
                      <Search size={18} />

                      <input
                        placeholder="Search tasks or assigned person..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                      />
                    </div>

                    <select
                      value={filter}
                      onChange={(e) => setFilter(e.target.value)}
                    >
                      <option>All</option>
                      <option>Pending</option>
                      <option>In Progress</option>
                      <option>Completed</option>
                    </select>
                  </div>

                  {loading ? (
                    <p className="empty">Loading tasks...</p>
                  ) : filteredTasks.length === 0 ? (
                    <p className="empty">
                      No tasks found. Add your first task!
                    </p>
                  ) : (
                    <div className="task-list">
                      {filteredTasks.map((task) => (
                        <TaskCard
                          key={task.id}
                          task={task}
                          onEdit={handleEdit}
                          onDelete={handleDelete}
                        />
                      ))}
                    </div>
                  )}
                </section>
              }
            />

            {/* Teams */}
            <Route
              path="/teams"
              element={
                <section className="page-panel">
                  <div className="page-heading">
                    <h2>Team Members</h2>
                    <p>
                      Task distribution by assigned person.
                      Team identities will be connected separately.
                    </p>
                  </div>

                  <AssigneeOverview tasks={tasks} />
                </section>
              }
            />

            {/* Settings */}
            <Route
              path="/settings"
              element={
                <section className="page-panel settings-page">
                  <div className="page-heading">
                    <h2>Settings</h2>
                    <p>Customize your Task Manager experience.</p>
                  </div>

                  <div className="settings-card">
                    <div>
                      <h3>Appearance</h3>
                      <p>Choose your preferred dashboard theme.</p>
                    </div>

                    <button
                      className="theme-toggle settings-theme-btn"
                      onClick={() =>
                        setTheme(theme === "light" ? "dark" : "light")
                      }
                    >
                      {theme === "light" ? (
                        <Moon size={18} />
                      ) : (
                        <Sun size={18} />
                      )}

                      {theme === "light" ? "Dark Mode" : "Light Mode"}
                    </button>
                  </div>
                </section>
              }
            />

            {/* Not Found */}
            <Route
              path="*"
              element={
                <div className="page-panel">
                  <h2>404 - Page Not Found</h2>
                  <Link to="/">Go to Dashboard</Link>
                </div>
              }
            />
          </Routes>
        </main>
      </div>

      {/* Task Form */}
      {showForm && (
        <TaskForm
          form={form}
          setForm={setForm}
          editingId={editingId}
          onSubmit={handleSubmit}
          onCancel={resetForm}
        />
      )}
    </div>
  );
}

export default App;
