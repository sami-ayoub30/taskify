import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const navigate = useNavigate();
  const { login, error } = useAuth();
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [formError, setFormError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setCredentials((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError("");

    if (!credentials.email || !credentials.password) {
      setFormError("Please fill in both email and password.");
      return;
    }

    try {
      await login(credentials);
      navigate("/", { replace: true });
    } catch {
      setFormError("Login failed. Please check your credentials.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6 py-12 sm:px-8">
        <div className="rounded-[2rem] border border-white/10 bg-slate-900/75 p-10 shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
          <div className="mb-8 space-y-2 text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
              Welcome back
            </p>
            <h1 className="text-3xl font-semibold text-slate-100">
              Sign in to your account
            </h1>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <label className="block text-sm font-medium text-slate-300">
              Email
              <input
                type="email"
                name="email"
                value={credentials.email}
                onChange={handleChange}
                className="mt-3 w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400"
                placeholder="hello@example.com"
              />
            </label>

            <label className="block text-sm font-medium text-slate-300">
              Password
              <input
                type="password"
                name="password"
                value={credentials.password}
                onChange={handleChange}
                className="mt-3 w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400"
                placeholder="Enter your password"
              />
            </label>

            {(formError || error) && (
              <p className="rounded-3xl bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
                {formError || error}
              </p>
            )}

            <button className="w-full rounded-3xl bg-gradient-to-r from-cyan-400 to-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.01]">
              Sign in
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            Don&apos;t have an account?{" "}
            <Link
              className="font-semibold text-slate-100 underline decoration-slate-500/40"
              to="/register"
            >
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
