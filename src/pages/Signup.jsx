import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { api } from "../api.js";
import { useAuth } from "../auth.jsx";

const WORK_TYPES = ["Language lessons", "Transcription", "Translation", "Data annotation"];
const COUNTRIES = { KE: "Kenya", UG: "Uganda", TZ: "Tanzania", RW: "Rwanda" };
const PAYOUT = {
  "Mobile money": { label: "Mobile money number", placeholder: "07XXXXXXXX", type: "tel" },
  "Bank transfer": { label: "Bank name and account number", placeholder: "Bank, account number", type: "text" },
  PayPal: { label: "PayPal email", placeholder: "you@example.com", type: "email" },
};
const STEPS = ["About you", "Work and payment", "Agreement"];

export default function Signup() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", password: "", workType: WORK_TYPES[0], country: "KE", payoutMethod: "Mobile money", payoutDetail: "",
    acceptTerms: false, over18: false, shareWithClients: false, marketing: false,
  });

  if (user) return <Navigate to="/dashboard" replace />;

  const bind = (name) => ({
    name,
    value: form[name],
    onChange: (e) => setForm({ ...form, [name]: e.target.value, ...(name === "payoutMethod" && { payoutDetail: "" }) }),
  });
  const tick = (name) => ({
    type: "checkbox",
    checked: form[name],
    onChange: (e) => setForm({ ...form, [name]: e.target.checked }),
  });

  async function submit(e) {
    e.preventDefault();
    setError("");
    if (step < STEPS.length - 1) return setStep(step + 1);
    setBusy(true);
    try {
      const data = await api("/auth/register", { method: "POST", body: form });
      setUser(data.user);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  const payout = PAYOUT[form.payoutMethod];

  return (
    <div className="mx-auto max-w-lg px-5 py-8">
      <h1 className="text-3xl font-bold">Create an account</h1>
      <p className="mt-2">Step {step + 1} of {STEPS.length}: {STEPS[step]}</p>
      <div className="my-3 h-2 rounded bg-indigo-200 dark:bg-indigo-900">
        <div className="h-2 rounded bg-sun transition-all" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
      </div>

      <form onSubmit={submit} className="card">
        {step === 0 && (
          <>
            <label>Your name<input className="field" required minLength={2} autoComplete="name" {...bind("name")} /></label>
            <label>Email<input className="field" type="email" required autoComplete="email" {...bind("email")} /></label>
            <label>Password (8 characters or more)<input className="field" type="password" required minLength={8} maxLength={72} autoComplete="new-password" {...bind("password")} /></label>
          </>
        )}
        {step === 1 && (
          <>
            <label>Work you want<select className="field" {...bind("workType")}>{WORK_TYPES.map((w) => <option key={w}>{w}</option>)}</select></label>
            <label>Country<select className="field" {...bind("country")}>{Object.entries(COUNTRIES).map(([code, name]) => <option key={code} value={code}>{name}</option>)}</select></label>
            <label>How should we pay you?<select className="field" {...bind("payoutMethod")}>{Object.keys(PAYOUT).map((m) => <option key={m}>{m}</option>)}</select></label>
            <label>{payout.label}<input key={form.payoutMethod} className="field" required type={payout.type} pattern={payout.pattern} placeholder={payout.placeholder} {...bind("payoutDetail")} /></label>
          </>
        )}
        {step === 2 && (
          <>
            <label className="check"><input required {...tick("acceptTerms")} /><span>
              I agree to the <Link className="underline" to="/terms" target="_blank">Terms and Conditions</Link> and
              have read the <Link className="underline" to="/privacy" target="_blank">Privacy Policy</Link>.
            </span></label>
            <label className="check"><input required {...tick("over18")} /><span>I am 18 years or older.</span></label>
            <label className="check"><input {...tick("shareWithClients")} /><span>
              Optional: share my name and skills with clients, including clients in the USA.
            </span></label>
            <label className="check"><input {...tick("marketing")} /><span>Optional: email me news and offers.</span></label>
          </>
        )}
        <p role="alert" className="mb-3 text-red-600 dark:text-red-300">{error}</p>
        <div className="flex gap-3">
          {step > 0 && <button type="button" className="btn-ghost" onClick={() => setStep(step - 1)}>Back</button>}
          <button className="btn flex-1" disabled={busy}>
            {step < STEPS.length - 1 ? "Continue" : busy ? "Creating…" : "Create account"}
          </button>
        </div>
      </form>
    </div>
  );
}
