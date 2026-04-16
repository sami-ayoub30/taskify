import { motion } from "framer-motion";

const priorities = ["Low", "Medium", "High"];

export default function TaskForm({
  isEditing,
  formData,
  onChange,
  onSubmit,
  onCancel,
}) {
  return (
    <motion.form
      layout
      onSubmit={onSubmit}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-5 rounded-[2rem] border border-white/10 bg-slate-900/75 p-6 shadow-2xl shadow-slate-950/20"
    >
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
          Task Form
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-slate-100">
          {isEditing ? "Edit task" : "Add new task"}
        </h2>
      </div>

      <div className="space-y-4">
        <label className="block text-sm font-medium text-slate-300">
          Title
          <input
            required
            name="title"
            value={formData.title}
            onChange={onChange}
            placeholder="eg. Set team goals"
            className="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400"
          />
        </label>

        <label className="block text-sm font-medium text-slate-300">
          Description
          <textarea
            required
            name="description"
            value={formData.description}
            onChange={onChange}
            rows={4}
            placeholder="Describe the task and objectives"
            className="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400"
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium text-slate-300">
            Due date
            <input
              required
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={onChange}
              className="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400"
            />
          </label>

          <label className="block text-sm font-medium text-slate-300">
            Priority
            <select
              name="priority"
              value={formData.priority}
              onChange={onChange}
              className="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400"
            >
              {priorities.map((priority) => (
                <option key={priority} value={priority}>
                  {priority}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        {isEditing && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-3xl border border-slate-700 bg-slate-950/80 px-5 py-3 text-sm font-semibold text-slate-300 transition hover:bg-slate-900/90"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className="rounded-3xl bg-gradient-to-r from-cyan-400 to-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.01]"
        >
          {isEditing ? "Update task" : "Add task"}
        </button>
      </div>
    </motion.form>
  );
}
