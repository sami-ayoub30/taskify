import { motion } from "framer-motion";
import { CheckCircle2, Edit3, Trash2 } from "lucide-react";

const priorityMap = {
  Low: "bg-emerald-500/15 text-emerald-300",
  Medium: "bg-amber-500/15 text-amber-300",
  High: "bg-rose-500/15 text-rose-300",
};

export default function TaskCard({ task, onToggleComplete, onEdit, onDelete }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25 }}
      className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/15"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3
            className={`text-lg font-semibold ${task.completed ? "text-slate-400 line-through" : "text-slate-100"}`}
          >
            {task.title}
          </h3>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            {task.description}
          </p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${priorityMap[task.priority]}`}
        >
          {task.priority}
        </span>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 text-sm text-slate-500">
        <span>Due {task.dueDate}</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleComplete(task.id || task._id)}
            className={`inline-flex items-center gap-2 rounded-3xl px-4 py-2 text-sm transition ${task.completed ? "bg-slate-800 text-slate-100" : "bg-slate-950/80 text-slate-300 hover:bg-slate-900/90"}`}
          >
            <CheckCircle2 className="h-4 w-4" />
            {task.completed ? "Completed" : "Mark done"}
          </button>
          <button
            type="button"
            onClick={() => onEdit(task)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-3xl bg-slate-950 text-slate-300 transition hover:bg-slate-900/90"
          >
            <Edit3 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(task.id || task._id)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-3xl bg-rose-500/10 text-rose-300 transition hover:bg-rose-500/15"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
