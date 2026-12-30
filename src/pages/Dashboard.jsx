import { useEffect, useState } from "react";
import { Navigate, useNavigate, Link } from "react-router-dom";
import { api } from "../api.js";
import { useAuth } from "../auth.jsx";

const CONSENTS = [
  ["shareWithClients", "Share my name and skills with clients, including clients in the USA"],
  ["marketing", "Email me news and offers"],
];

export default function Dashboard() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [paid, setPaid] = useState(null);

  useEffect(() => {
    api("/payments/config").then((c) => setPaid(Boolean(c.paid))).catch(() => setPaid(false));
  }, []);

  if (user === undefined || paid === null) return <p className="p-10 text-center">Loading…</p>;
  if (!user) return <Navigate to="/login" replace />;

  async function setConsent(key, value) {
    try {
      const data = await api("/account/consent", { method: "PATCH", body: { [key]: value } });
      setUser(data.user);
      setMessage("Choice saved.");
    } catch (err) { setMessage(err.message); }
  }

  async function remove(e) {
    e.preventDefault();
    if (!window.confirm("Delete your account permanently?")) return;
    try {
      await api("/account", { method: "DELETE", body: { password: new FormData(e.target).get("password") } });
      navigate("/"); setUser(null);
    } catch (err) { setMessage(err.message); }
  }

  return (
    <div className="mx-auto max-w-2xl px-5 py-8">
      <h1 className="text-3xl font-bold">Karibu, {user.name}</h1>

      {!paid && (
        <div className="card mt-4 border-l-4 border-amber-500">
          <h2>🚀 Activate to start earning</h2>
          <p>Your account is ready. Activate it once and unlock all available tasks.</p>
          <Link to="/payment" className="btn mt-3 inline-block">Activate now →</Link>
        </div>
      )}

      {paid && (
        <div className="card mt-4">
          <p>✅ <strong>Account activated.</strong> You can start tasks any time.</p>
          <Link to="/tasks" className="btn mt-3 inline-block">Browse tasks</Link>
        </div>
      )}

      <dl className="card mt-4 grid gap-2 sm:grid-cols-2">
        {[["Email", user.email], ["Country", user.country], ["Work", user.workType], ["Paid by", user.payoutMethod], ["Payout details", user.payoutHint]].map(([k, v]) => (
          <div key={k}><dt className="font-bold">{k}</dt><dd className="break-all">{v}</dd></div>
        ))}
      </dl>

      <h2>Privacy choices</h2>
      <div className="card">
        {CONSENTS.map(([key, label]) => (
          <label key={key} className="check">
            <input type="checkbox" checked={user.consent[key]} onChange={(e) => setConsent(key, e.target.checked)} />
            <span>{label}</span>
          </label>
        ))}
        <a href="/api/account/export" className="btn-ghost">Download my data</a>
      </div>

      <p role="status" className="my-3">{message}</p>

      <h2>Delete account</h2>
      <form onSubmit={remove} className="card">
        <label>Your password<input className="field" name="password" type="password" required autoComplete="current-password" /></label>
        <button className="btn-ghost text-red-600 dark:text-red-300">Delete my account</button>
      </form>
    </div>
  );
}