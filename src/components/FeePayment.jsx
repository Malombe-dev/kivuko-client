import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";

export default function FeePayment({ onPaid }) {
  const [config, setConfig] = useState(null);
  const [latest, setLatest] = useState(null);
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api("/payments/config")
      .then((c) => {
        setConfig(c);
        setAmount(String(c.amount ?? "")); // prefill from server
      })
      .catch(() => setConfig({ enabled: false }));
  }, []);

  // Poll while pending
  useEffect(() => {
    if (!config?.enabled) return;
    let tries = 0, timer;
    async function check() {
      try {
        const r = await api("/payments/latest");
        setLatest(r);
        if (r.status === "paid") { onPaid?.(); return; }
        if (r.status !== "pending") return;
      } catch {}
      if (++tries < 24) timer = setTimeout(check, 5000);
    }
    check();
    return () => clearTimeout(timer);
  }, [config, onPaid]);

  async function pay(e) {
    e.preventDefault();
    setMessage("");

    const value = Number(amount);
    const min = Number(config.amount);
    if (!value || Number.isNaN(value)) { setMessage("Enter an amount to continue."); return; }
    if (value < min) {
      setMessage(`Minimum activation fee is ${config.currency} ${min}.`);
      return;
    }

    setBusy(true);
    try {
      const { url } = await api("/payments", {
        method: "POST",
        body: { acceptFee: true, amount: value },
      });
      window.location.assign(url);
    } catch (err) {
      setMessage(err.message);
      setBusy(false);
    }
  }

  if (!config?.enabled) return null;
  const paid = config.paid || latest?.status === "paid";

  if (paid) return (
    <div className="card">
      <h2>Account activated ✅</h2>
      <p>Payment received. You can now start tasks.</p>
    </div>
  );

  return (
    <form onSubmit={pay} className="card">
      <h2>Activate your account</h2>
      <p className="mb-3">
        One-time activation fee: <strong>{config.currency} {config.amount}</strong>.
        It does not guarantee work or earnings.
      </p>

      <label>
        Amount to pay ({config.currency})
        <input
          className="field"
          type="number"
          min={config.amount}
          step="1"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder={`Minimum ${config.amount}`}
        />
      </label>

      {latest?.status === "pending" && (
        <p className="mb-3">A payment is waiting for confirmation. If money has left your account, do not pay again.</p>
      )}
      {latest?.status === "failed" && (
        <p className="mb-3">Your last payment was not completed.</p>
      )}

      <label className="check">
        <input type="checkbox" required />
        <span>I have read the <Link to="/refunds" target="_blank" className="underline">Refund Policy</Link>.</span>
      </label>

      <button className="btn" disabled={busy || !amount}>
        {busy ? "Redirecting…" : "Continue to IntaSend"}
      </button>
      <p role="status" className="mt-3">{message}</p>
    </form>
  );
}