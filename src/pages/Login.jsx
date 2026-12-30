import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { api } from "../api.js";
import { useAuth } from "../auth.jsx";

export default function Login() {
  const { user, setUser } = useAuth();
  const [error, setError] = useState("");

  if (user) return <Navigate to="/dashboard" replace />;

  async function submit(e) {
    e.preventDefault();
    setError("");
    try {
      const data = await api("/auth/login", { method: "POST", body: Object.fromEntries(new FormData(e.target)) });
      setUser(data.user);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="mx-auto max-w-lg px-5 py-8">
      <h1 className="mb-4 text-3xl font-bold">Log in</h1>
      <form onSubmit={submit} className="card">
        <label>Email<input className="field" name="email" type="email" required autoComplete="email" /></label>
        <label>Password<input className="field" name="password" type="password" required autoComplete="current-password" /></label>
        <p role="alert" className="mb-3 text-red-600 dark:text-red-300">{error}</p>
        <button className="btn w-full">Log in</button>
        <p className="mt-3">New here? <Link to="/signup" className="underline">Create an account</Link></p>
      </form>
    </div>
  );
}
