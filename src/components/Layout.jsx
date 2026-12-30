import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth.jsx";
import { api } from "../api.js";
import { POLICIES } from "../pages/policies.js";

export default function Layout({ children }) {
  const { user, setUser } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  async function logout() {
    await api("/auth/logout", { method: "POST" });
    setUser(null);
    navigate("/");
  }

  const links = user ? (
    <>
      <Link to="/dashboard">My account</Link>
      <Link to="/tasks">Tasks</Link>
      <button className="cursor-pointer text-left" onClick={logout}>Log out</button>
    </>
  ) : (
    <>
      <Link to="/login">Log in</Link>
      <Link to="/signup" className="font-bold text-sun">Create account</Link>
    </>
  );

  return (
    <div className="flex min-h-screen flex-col">
      <nav className="bg-brand text-white">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between px-5 py-4">
          <Link to="/" className="text-xl font-bold">TalentBridge Africa</Link>
          <button className="cursor-pointer sm:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
          <div onClick={() => setOpen(false)} className={`${open ? "flex" : "hidden"} w-full flex-col gap-3 pt-3 sm:flex sm:w-auto sm:flex-row sm:pt-0`}>
            {links}
          </div>
        </div>
      </nav>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-indigo-200 px-5 py-8 text-sm dark:border-indigo-800">
        <div className="mx-auto flex max-w-4xl flex-wrap gap-x-5 gap-y-2">
          {Object.entries(POLICIES).map(([slug, p]) => (
            <Link key={slug} to={`/${slug}`} className="underline">{p.title}</Link>
          ))}
        </div>
      </footer>
    </div>
  );
}