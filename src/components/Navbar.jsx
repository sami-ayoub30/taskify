import { Bell, LogOut, Search, UserCircle2 } from "lucide-react";

export default function Navbar({ searchValue, onSearch, userName, onLogout }) {
  return (
    <div className="flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-slate-900/75 p-5 shadow-2xl shadow-slate-950/20 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-cyan-400 to-sky-500 text-slate-950 shadow-lg shadow-cyan-500/20">
          TM
        </div>
        <div>
          <p className="text-sm text-slate-400">Welcome back{userName ? `, ${userName}` : ''}</p>
          <h1 className="text-xl font-semibold text-slate-50">Task Manager Dashboard</h1>
        </div>
      </div>

      <div className="flex flex-1 items-center gap-4">
        <label className="relative flex w-full items-center rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 shadow-inner shadow-slate-950/20 focus-within:border-sky-400 sm:max-w-md">
          <Search className="mr-3 h-5 w-5 text-slate-400" />
          <input
            value={searchValue}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Search tasks"
            className="w-full bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
          />
        </label>

        <button className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-900 text-slate-200 ring-1 ring-white/10 transition hover:bg-slate-800">
          <Bell className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={onLogout}
          className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-950 text-slate-200 transition hover:bg-slate-900/90"
        >
          <LogOut className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
