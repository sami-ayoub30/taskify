import { useEffect, useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api/axios.js";
import Navbar from "../components/Navbar.jsx";
import TaskCard from "../components/TaskCard.jsx";
import TaskForm from "../components/TaskForm.jsx";

const defaultForm = {
  title: "",
  description: "",
  dueDate: "",
  priority: "Medium",
};

function formatDate(dateString) {
  if (!dateString) return "";
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [formData, setFormData] = useState(defaultForm);
  const [editingId, setEditingId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  const loadTasks = async () => {
    setIsLoading(true);
    setMessage("");
    try {
      const { data } = await api.get("/tasks");
      setTasks(
        data.map((task) => ({
          ...task,
          id: task._id,
          completed: task.status === "completed",
          dueDate: task.dueDate ? task.dueDate.slice(0, 10) : "",
        })),
      );
    } catch (err) {
      setMessage("Unable to fetch tasks. Please sign in again.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const getFilterButtonClass = (value) =>
    "rounded-3xl px-4 py-2 transition " +
    (filter === value
      ? "bg-slate-800 text-slate-100 shadow-lg shadow-slate-950/20"
      : "text-slate-400 hover:bg-slate-900/70 hover:text-slate-100");

  const filteredTasks = useMemo(() => {
    return tasks
      .filter((task) => {
        if (filter === "Active") return !task.completed;
        if (filter === "Completed") return task.completed;
        return true;
      })
      .filter((task) => {
        const query = searchTerm.toLowerCase();
        return (
          task.title.toLowerCase().includes(query) ||
          task.description.toLowerCase().includes(query)
        );
      });
  }, [tasks, filter, searchTerm]);

  const completedCount = tasks.filter((task) => task.completed).length;
  const taskCount = tasks.length;

  const handleSearch = (value) => setSearchTerm(value);

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!formData.title || !formData.description || !formData.dueDate) {
      setMessage("Please complete the task form before saving.");
      return;
    }

    setMessage("");
    try {
      if (editingId) {
        const { data } = await api.put(`/tasks/${editingId}`, {
          title: formData.title,
          description: formData.description,
          dueDate: formData.dueDate,
          priority: formData.priority,
        });

        setTasks((current) =>
          current.map((task) =>
            task._id === editingId
              ? {
                  ...data,
                  id: data._id,
                  completed: data.status === "completed",
                  dueDate: data.dueDate ? data.dueDate.slice(0, 10) : "",
                }
              : task,
          ),
        );
        setEditingId(null);
      } else {
        const { data } = await api.post("/tasks", {
          title: formData.title,
          description: formData.description,
          dueDate: formData.dueDate,
          priority: formData.priority,
          status: "pending",
        });

        setTasks((current) => [
          {
            ...data,
            id: data._id,
            completed: data.status === "completed",
            dueDate: data.dueDate ? data.dueDate.slice(0, 10) : "",
          },
          ...current,
        ]);
      }

      setFormData(defaultForm);
    } catch (err) {
      setMessage("Unable to save task. Please try again.");
    }
  };

  const handleEdit = (task) => {
    setEditingId(task.id);
    setFormData({
      title: task.title,
      description: task.description,
      dueDate: task.dueDate,
      priority: task.priority || "Medium",
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData(defaultForm);
    setMessage("");
  };

  const handleToggleComplete = async (taskId) => {
    const task = tasks.find((item) => item.id === taskId);
    if (!task) return;

    try {
      const newStatus = task.completed ? "pending" : "completed";
      const { data } = await api.put(`/tasks/${taskId}`, { status: newStatus });
      setTasks((current) =>
        current.map((item) =>
          item.id === taskId
            ? {
                ...data,
                id: data._id,
                completed: data.status === "completed",
                dueDate: data.dueDate ? data.dueDate.slice(0, 10) : "",
              }
            : item,
        ),
      );
    } catch (err) {
      setMessage("Failed to update task status.");
    }
  };

  const handleDelete = async (taskId) => {
    try {
      await api.delete(`/tasks/${taskId}`);
      setTasks((current) => current.filter((task) => task.id !== taskId));
      if (editingId === taskId) {
        handleCancelEdit();
      }
    } catch (err) {
      setMessage(
        err.response?.data?.message || err.message || "Unable to delete task.",
      );
      console.error("Task delete failed:", err);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl"
          style={{ animation: "float 28s ease-in-out infinite" }}
        />
        <div
          className="absolute -right-16 top-80 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl"
          style={{ animation: "float 32s ease-in-out infinite" }}
        />
        <div
          className="absolute left-1/2 top-1/4 h-64 w-64 -translate-x-1/2 rounded-full bg-slate-400/10 blur-3xl"
          style={{ animation: "float-slow 34s ease-in-out infinite" }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <Navbar
          userName={user?.name}
          searchValue={searchTerm}
          onSearch={handleSearch}
          onLogout={logout}
        />

        <main className="space-y-6">
          <section className="rounded-[2rem] border border-white/10 bg-slate-900/75 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
                  Progress summary
                </p>
                <h2 className="mt-2 text-3xl font-semibold text-slate-100">
                  {completedCount}/{taskCount} tasks completed
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                <div className="rounded-3xl bg-slate-950/80 px-4 py-3 text-sm text-slate-300">
                  {taskCount} Total
                </div>
                <div className="rounded-3xl bg-slate-950/80 px-4 py-3 text-sm text-slate-300">
                  {taskCount - completedCount} Active
                </div>
                <div className="rounded-3xl bg-slate-950/80 px-4 py-3 text-sm text-slate-300">
                  {completedCount} Completed
                </div>
              </div>
            </div>
          </section>

          <div className="grid gap-6 xl:grid-cols-[1.5fr_0.9fr]">
            <section className="space-y-6 rounded-[2rem] border border-white/10 bg-slate-900/75 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-slate-400">Task list</p>
                  <h3 className="text-2xl font-semibold text-slate-100">
                    Manage your workload
                  </h3>
                </div>
                <div className="inline-flex rounded-3xl bg-slate-950/80 p-1 text-sm text-slate-300">
                  {["All", "Active", "Completed"].map((value) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setFilter(value)}
                      className={getFilterButtonClass(value)}
                    >
                      {value}
                    </button>
                  ))}
                </div>
              </div>

              {message && (
                <div className="rounded-3xl bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
                  {message}
                </div>
              )}

              <div className="grid gap-4">
                {isLoading ? (
                  <div className="rounded-[2rem] border border-dashed border-slate-700 bg-slate-950/70 p-10 text-center text-slate-400">
                    Loading tasks...
                  </div>
                ) : (
                  <AnimatePresence>
                    {filteredTasks.length > 0 ? (
                      filteredTasks.map((task) => (
                        <TaskCard
                          key={task.id}
                          task={task}
                          onToggleComplete={handleToggleComplete}
                          onEdit={handleEdit}
                          onDelete={handleDelete}
                        />
                      ))
                    ) : (
                      <div className="rounded-[2rem] border border-dashed border-slate-700 bg-slate-950/70 p-10 text-center text-slate-400">
                        No tasks match the current filter.
                      </div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            </section>

            <TaskForm
              isEditing={Boolean(editingId)}
              formData={formData}
              onChange={handleFormChange}
              onSubmit={handleSubmit}
              onCancel={handleCancelEdit}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
