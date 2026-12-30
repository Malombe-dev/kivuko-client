import { useEffect, useState } from "react";
import { Navigate, Link } from "react-router-dom";
import { api } from "../api.js";
import { useAuth } from "../auth.jsx";

export default function Payment() {
  const { user } = useAuth();
  const [config, setConfig] = useState(null);
  const [latest, setLatest] = useState(null);
  const [amount, setAmount] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState("stk");

  useEffect(() => {
    api("/payments/config")
      .then((c) => { setConfig(c); setAmount(String(c.amount ?? "")); })
      .catch(() => setConfig({ enabled: false }));
  }, []);

  useEffect(() => {
    if (!latest || latest.status !== "pending") return;
    let tries = 0, timer;
    async function check() {
      try {
        const r = await api("/payments/latest");
        setLatest(r);
        if (r.status === "paid") { setMessage("Payment received ✅"); return; }
        if (r.status === "failed") { setMessage("Payment failed or was cancelled."); return; }
      } catch {}
      if (++tries < 24) timer = setTimeout(check, 5000);
    }
    timer = setTimeout(check, 3000);
    return () => clearTimeout(timer);
  }, [latest]);

  if (user === undefined) return <p className="p-10 text-center">Loading…</p>;
  if (!user) return <Navigate to="/login" replace />;
  if (!config) return <p className="p-10 text-center">Loading…</p>;
  if (!config.enabled) return <p className="p-10 text-center">Payments are not available right now.</p>;

  const paid = config.paid || latest?.status === "paid";
  if (paid) {
    return (
      <div className="mx-auto max-w-lg px-5 py-10">
        <div className="card text-center">
          <h2>Account activated ✅</h2>
          <p className="mt-2">You can now start any task.</p>
          <Link to="/tasks" className="btn mt-4 inline-block">Go to tasks</Link>
        </div>
      </div>
    );
  }

  async function submit(e) {
    e.preventDefault();
    setMessage("");

    const value = Number(amount);
    const min = Number(config.amount);
    if (!value || Number.isNaN(value)) return setMessage("Enter an amount.");
    if (value < min) return setMessage(`Minimum is ${config.currency} ${min}.`);

    setBusy(true);
    try {
      if (mode === "stk") {
        if (!phone) { setBusy(false); return setMessage("Enter your M-Pesa phone number."); }
        const r = await api("/payments/stk", { method: "POST", body: { amount: value, phone } });
        setLatest({ status: "pending", ...r });
        setMessage("Check your phone and enter your M-Pesa PIN to complete the payment.");
      } else {
        const { url } = await api("/payments", { method: "POST", body: { acceptFee: true, amount: value } });
        window.location.assign(url);
      }
    } catch (err) {
      setMessage(err.message);
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-lg px-5 py-10">
      <h1 className="text-3xl font-bold">Activate your account</h1>
      <p className="muted mt-1">
        One-time fee: <strong>{config.currency} {config.amount}</strong>. Unlocks all tasks.
      </p>

      <form onSubmit={submit} className="card mt-5">
        <div className="mb-4 flex gap-2">
          <button
            type="button"
            onClick={() => setMode("stk")}
            className={`flex-1 rounded-lg border px-3 py-2 text-sm font-bold ${mode === "stk" ? "border-emerald-500 bg-emerald-50 text-emerald-700" : ""}`}
          >
            📱 M-Pesa STK push
          </button>
          <button
            type="button"
            onClick={() => setMode("hosted")}
            className={`flex-1 rounded-lg border px-3 py-2 text-sm font-bold ${mode === "hosted" ? "border-indigo-500 bg-indigo-50 text-indigo-700" : ""}`}
          >
            💳 IntaSend page
          </button>
        </div>

        <label>
          Amount ({config.currency})
          <input
            className="field"
            type="number"
            min={config.amount}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </label>

        {mode === "stk" && (
          <label>
            M-Pesa phone number
            <input
              className="field"
              type="tel"
              placeholder="07XX XXX XXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </label>
        )}

        {latest?.status === "pending" && mode === "stk" && (
          <p className="my-3 text-sm text-amber-700 dark:text-amber-300">
            ⏳ Waiting for you to enter your M-Pesa PIN…
          </p>
        )}

        <button className="btn mt-4" disabled={busy || latest?.status === "pending"}>
          {busy ? "Sending…" : mode === "stk" ? "Send STK push to my phone" : "Continue to IntaSend"}
        </button>

        <p role="status" className="mt-3 text-sm">{message}</p>
      </form>

      <p className="mt-4 text-sm muted">
        By paying you agree to our <Link to="/refunds" className="underline">Refund Policy</Link>.
      </p>
    </div>
  );
}