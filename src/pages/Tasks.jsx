import { useEffect, useMemo, useState } from "react";
import { Navigate, useNavigate, Link } from "react-router-dom";
import { api } from "../api.js";
import { useAuth } from "../auth.jsx";

const DUMMY_TASKS = [
  { id: "t01", title: "Transcribe 3-minute Swahili interview",      company: "LingoBridge Inc.",  reward: 650,  duration: "~25 min", tag: "Hot",     category: "Transcription",     slots: 3 },
  { id: "t02", title: "Translate product description EN → SW",      company: "NovaTech Retail",  reward: 900,  duration: "~30 min", tag: "New",     category: "Translation",       slots: 5 },
  { id: "t03", title: "Label 40 product images",                    company: "DataLoop AI",      reward: 500,  duration: "~20 min", tag: "",        category: "Data annotation",   slots: 8 },
  { id: "t04", title: "1-hour beginner Swahili lesson",             company: "LearnAfrika",      reward: 1800, duration: "60 min",  tag: "Premium", category: "Language lessons",  slots: 2 },
  { id: "t05", title: "Proofread 500-word English article",         company: "WordCraft Media",  reward: 400,  duration: "~15 min", tag: "",        category: "Transcription",     slots: 6 },
  { id: "t06", title: "Transcribe 5-minute Yoruba audio",           company: "Global Voices",    reward: 1100, duration: "~40 min", tag: "Hot",     category: "Transcription",     slots: 2 },
  { id: "t07", title: "Translate customer feedback EN → SW",        company: "HelpDesk Pro",     reward: 750,  duration: "~25 min", tag: "New",     category: "Translation",       slots: 4 },
  { id: "t08", title: "Label 60 text comments for sentiment",       company: "DataLoop AI",      reward: 600,  duration: "~30 min", tag: "",        category: "Data annotation",   slots: 7 },
  { id: "t09", title: "Transcribe 4-minute Amharic podcast",        company: "Echo Media",       reward: 850,  duration: "~35 min", tag: "New",     category: "Transcription",     slots: 3 },
  { id: "t10", title: "Translate legal notice EN → SW",             company: "LexBridge LLP",    reward: 1400, duration: "~50 min", tag: "Premium", category: "Translation",       slots: 2 },
  { id: "t11", title: "30-minute beginner Yoruba lesson",           company: "LearnAfrika",      reward: 1000, duration: "30 min",  tag: "Hot",     category: "Language lessons",  slots: 3 },
  { id: "t12", title: "Proofread Swahili blog post",                company: "WordCraft Media",  reward: 450,  duration: "~15 min", tag: "",        category: "Transcription",     slots: 5 },
  { id: "t13", title: "Label 50 audio clips for accent",            company: "VoiceLab AI",      reward: 700,  duration: "~35 min", tag: "New",     category: "Data annotation",   slots: 6 },
  { id: "t14", title: "Translate app UI strings EN → SW",           company: "MobiPay Ltd.",     reward: 950,  duration: "~30 min", tag: "",        category: "Translation",       slots: 4 },
  { id: "t15", title: "Transcribe 6-minute Zulu interview",         company: "LingoBridge Inc.", reward: 1250, duration: "~45 min", tag: "Hot",     category: "Transcription",     slots: 2 },
  { id: "t16", title: "45-minute conversational Swahili lesson",    company: "TalkAfrica",       reward: 1500, duration: "45 min",  tag: "Premium", category: "Language lessons",  slots: 2 },
  { id: "t17", title: "Label 80 image categories",                  company: "DataLoop AI",      reward: 550,  duration: "~25 min", tag: "",        category: "Data annotation",   slots: 9 },
  { id: "t18", title: "Proofread 700-word English essay",           company: "WordCraft Media",  reward: 500,  duration: "~20 min", tag: "New",     category: "Transcription",     slots: 5 },
  { id: "t19", title: "Translate marketing email EN → SW",          company: "NovaTech Retail",  reward: 800,  duration: "~25 min", tag: "",        category: "Translation",       slots: 4 },
  { id: "t20", title: "Transcribe 2-minute Kikuyu audio",           company: "Global Voices",    reward: 500,  duration: "~20 min", tag: "",        category: "Transcription",     slots: 6 },
  { id: "t21", title: "Translate job description EN → SW",          company: "HireBridge",       reward: 700,  duration: "~25 min", tag: "New",     category: "Translation",       slots: 4 },
  { id: "t22", title: "Label 100 tweets for sentiment",             company: "VoiceLab AI",      reward: 800,  duration: "~40 min", tag: "Hot",     category: "Data annotation",   slots: 5 },
  { id: "t23", title: "Transcribe 8-minute Swahili panel",          company: "Echo Media",       reward: 1600, duration: "~55 min", tag: "Premium", category: "Transcription",     slots: 2 },
  { id: "t24", title: "30-minute intermediate Swahili lesson",      company: "TalkAfrica",       reward: 1100, duration: "30 min",  tag: "",        category: "Language lessons",  slots: 4 },
  { id: "t25", title: "Proofread 400-word French article",          company: "WordCraft Media",  reward: 450,  duration: "~15 min", tag: "",        category: "Transcription",     slots: 6 },
  { id: "t26", title: "Translate website terms EN → SW",            company: "LexBridge LLP",    reward: 1200, duration: "~45 min", tag: "New",     category: "Translation",       slots: 3 },
  { id: "t27", title: "Label 30 product photos",                    company: "DataLoop AI",      reward: 400,  duration: "~15 min", tag: "",        category: "Data annotation",   slots: 10 },
  { id: "t28", title: "Transcribe 3-minute Lingala audio",          company: "Global Voices",    reward: 700,  duration: "~25 min", tag: "",        category: "Transcription",     slots: 5 },
  { id: "t29", title: "1-hour advanced Swahili lesson",             company: "LearnAfrika",      reward: 2000, duration: "60 min",  tag: "Premium", category: "Language lessons",  slots: 2 },
  { id: "t30", title: "Translate support tickets EN → SW",          company: "HelpDesk Pro",     reward: 850,  duration: "~30 min", tag: "Hot",     category: "Translation",       slots: 3 },
  { id: "t31", title: "Label 60 videos by topic",                   company: "VoiceLab AI",      reward: 900,  duration: "~40 min", tag: "New",     category: "Data annotation",   slots: 4 },
  { id: "t32", title: "Proofread 600-word Hausa article",           company: "WordCraft Media",  reward: 550,  duration: "~20 min", tag: "",        category: "Transcription",     slots: 4 },
  { id: "t33", title: "Transcribe 4-minute Somali podcast",         company: "Echo Media",       reward: 800,  duration: "~30 min", tag: "New",     category: "Transcription",     slots: 4 },
  { id: "t34", title: "45-minute beginner Amharic lesson",          company: "TalkAfrica",       reward: 1300, duration: "45 min",  tag: "",        category: "Language lessons",  slots: 3 },
  { id: "t35", title: "Translate app notifications EN → SW",        company: "MobiPay Ltd.",     reward: 600,  duration: "~20 min", tag: "",        category: "Translation",       slots: 5 },
  { id: "t36", title: "Label 50 audio clips for emotion",           company: "DataLoop AI",      reward: 650,  duration: "~30 min", tag: "",        category: "Data annotation",   slots: 6 },
  { id: "t37", title: "Transcribe 7-minute Swahili meeting",        company: "LingoBridge Inc.", reward: 1350, duration: "~50 min", tag: "Hot",     category: "Transcription",     slots: 2 },
  { id: "t38", title: "Translate brochure EN → SW",                 company: "NovaTech Retail",  reward: 700,  duration: "~25 min", tag: "",        category: "Translation",       slots: 4 },
  { id: "t39", title: "Proofread 350-word Swahili article",         company: "WordCraft Media",  reward: 400,  duration: "~15 min", tag: "",        category: "Transcription",     slots: 7 },
  { id: "t40", title: "30-minute conversational Zulu lesson",       company: "LearnAfrika",      reward: 950,  duration: "30 min",  tag: "New",     category: "Language lessons",  slots: 3 },
  { id: "t41", title: "Label 70 images for vehicle types",          company: "DataLoop AI",      reward: 600,  duration: "~25 min", tag: "",        category: "Data annotation",   slots: 8 },
  { id: "t42", title: "Transcribe 5-minute Tigrinya audio",         company: "Global Voices",    reward: 1000, duration: "~35 min", tag: "New",     category: "Transcription",     slots: 3 },
  { id: "t43", title: "Translate invoice template EN → SW",         company: "LexBridge LLP",    reward: 900,  duration: "~30 min", tag: "",        category: "Translation",       slots: 3 },
  { id: "t44", title: "1-hour intermediate Yoruba lesson",          company: "TalkAfrica",       reward: 1500, duration: "60 min",  tag: "Hot",     category: "Language lessons",  slots: 2 },
  { id: "t45", title: "Label 90 text reviews for sentiment",        company: "VoiceLab AI",      reward: 750,  duration: "~35 min", tag: "",        category: "Data annotation",   slots: 6 },
  { id: "t46", title: "Proofread 800-word English report",          company: "WordCraft Media",  reward: 650,  duration: "~25 min", tag: "New",     category: "Transcription",     slots: 4 },
  { id: "t47", title: "Transcribe 3-minute Rwandan interview",      company: "Echo Media",       reward: 650,  duration: "~25 min", tag: "",        category: "Transcription",     slots: 5 },
  { id: "t48", title: "Translate terms of service EN → SW",         company: "LexBridge LLP",    reward: 1100, duration: "~40 min", tag: "Premium", category: "Translation",       slots: 2 },
  { id: "t49", title: "30-minute beginner Kikuyu lesson",           company: "LearnAfrika",      reward: 900,  duration: "30 min",  tag: "New",     category: "Language lessons",  slots: 3 },
  { id: "t50", title: "Label 40 audio clips for noise level",       company: "DataLoop AI",      reward: 500,  duration: "~20 min", tag: "",        category: "Data annotation",   slots: 9 },
];

const PAGE_SIZE = 10;

const FEED_SEED = [
  { name: "Amina W.",  amount: 1000, city: "Nairobi",  mins: 2 },
  { name: "Brian K.",  amount: 750,  city: "Kisumu",   mins: 5 },
  { name: "Faith N.",  amount: 1500, city: "Mombasa",  mins: 8 },
  { name: "Joseph M.", amount: 900,  city: "Nakuru",   mins: 12 },
  { name: "Grace A.",  amount: 1200, city: "Eldoret",  mins: 16 },
];

const NEW_PAYOUTS = [
  { name: "Peter O.",   amount: 600,  city: "Thika" },
  { name: "Mary W.",    amount: 850,  city: "Nyeri" },
  { name: "Daniel K.",  amount: 1100, city: "Machakos" },
  { name: "Esther M.",  amount: 700,  city: "Kisii" },
  { name: "Samuel N.",  amount: 950,  city: "Meru" },
  { name: "Cynthia O.", amount: 1300, city: "Kakamega" },
];

const ACTIVITY = [
  "Amina W. just started a task",
  "Brian K. just got paid",
  "Faith N. is working now",
  "Joseph M. just finished a task",
  "Grace A. just received KES 1,200",
  "Daniel K. just claimed a transcription task",
  "Mary W. just started a translation task",
];

const TAG_STYLES = {
  Hot:     "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300",
  New:     "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
  Premium: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
};

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function Tasks() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [config, setConfig] = useState(null);
  const [paid, setPaid] = useState(null);
  const [feed, setFeed] = useState([]);
  const [activity, setActivity] = useState(ACTIVITY[0]);
  const [filter, setFilter] = useState("All");
  const [order, setOrder] = useState(() => DUMMY_TASKS.map((t) => t.id));
  const [autoShuffle, setAutoShuffle] = useState(false);
  const [page, setPage] = useState(1);

  // ── ALL HOOKS MUST RUN ON EVERY RENDER — nothing below is conditional ──

  useEffect(() => {
    api("/payments/config")
      .then((c) => { setConfig(c); setPaid(Boolean(c.paid)); })
      .catch(() => setPaid(false));
  }, []);

  useEffect(() => {
    setFeed(FEED_SEED);
    const id = setInterval(() => {
      setFeed((prev) => {
        const next = prev.map((f) => ({ ...f, mins: f.mins + 1 }));
        const pick = NEW_PAYOUTS[Math.floor(Math.random() * NEW_PAYOUTS.length)];
        next.unshift({ ...pick, mins: 0 });
        return next.slice(0, 6);
      });
    }, 7000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setActivity(ACTIVITY[Math.floor(Math.random() * ACTIVITY.length)]);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  function shuffleNow() {
    setOrder(shuffle(DUMMY_TASKS.map((t) => t.id)));
    setPage(1);
  }

  useEffect(() => {
    if (!autoShuffle) return;
    shuffleNow();
    const id = setInterval(shuffleNow, 10000);
    return () => clearInterval(id);
  }, [autoShuffle]);

  useEffect(() => {
    setPage(1);
  }, [filter]);

  const ordered = useMemo(
    () => order.map((id) => DUMMY_TASKS.find((t) => t.id === id)).filter(Boolean),
    [order]
  );
  const filtered = useMemo(
    () => (filter === "All" ? ordered : ordered.filter((t) => t.category === filter)),
    [ordered, filter]
  );

  // ── END OF HOOKS — early returns below are safe ──

  if (user === undefined || paid === null) return <p className="p-10 text-center">Loading…</p>;
  if (!user) return <Navigate to="/login" replace />;

  function startTask(task) {
    if (!paid) {
      const fee = config ? `${config.currency} ${config.amount}` : "the activation fee";
      const ok = window.confirm(
        `Start "${task.title}"?\n\nActivate your account first — one-time fee ${fee}.\n\nContinue to payment?`
      );
      if (ok) navigate("/payment");
      return;
    }
    navigate(`/tasks/${task.id}`);
  }

  const categories = ["All", ...new Set(DUMMY_TASKS.map((t) => t.category))];

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const totalEarned = DUMMY_TASKS.reduce((s, t) => s + t.reward, 0);
  const totalSlots = DUMMY_TASKS.reduce((s, t) => s + t.slots, 0);

  function goPage(p) {
    if (p < 1 || p > totalPages) return;
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function pageNumbers() {
    const nums = [];
    const add = (n) => nums.push(n);
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) add(i);
      return nums;
    }
    add(1);
    if (safePage > 4) add("…");
    for (let i = Math.max(2, safePage - 1); i <= Math.min(totalPages - 1, safePage + 1); i++) add(i);
    if (safePage < totalPages - 3) add("…");
    add(totalPages);
    return nums;
  }

  return (
    <div className="mx-auto max-w-3xl px-5 py-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">Available tasks</h1>
          <p className="muted mt-1">
            Pick any task and start earning today.{" "}
            <strong className="text-emerald-700 dark:text-emerald-300">
              {totalSlots} slots open
            </strong>
          </p>
        </div>
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
          🟢 {DUMMY_TASKS.length} tasks live
        </span>
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-xl bg-indigo-50 px-3 py-2 text-sm dark:bg-indigo-950/50">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-500" />
        </span>
        <span className="muted">{activity}</span>
      </div>

      <div className="card mt-5 overflow-hidden">
        <div className="mb-3 flex items-center justify-between">
          <p className="flex items-center gap-2 text-sm font-bold">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            💸 Recent payouts
          </p>
          <span className="text-xs muted">Live</span>
        </div>
        <div className="flex flex-col gap-2">
          {feed.map((f, i) => (
            <div
              key={`${f.name}-${i}`}
              className="flex items-center justify-between gap-3 rounded-xl bg-emerald-50 px-3 py-2 text-sm transition-all dark:bg-emerald-900/30"
              style={{ opacity: i === 0 ? 1 : Math.max(0.5, 1 - i * 0.1) }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300">
                  {f.name[0]}
                </span>
                <div className="min-w-0">
                  <p className="truncate">
                    <strong>{f.name}</strong>{" "}
                    <span className="muted">· {f.city}</span>
                  </p>
                  <p className="text-xs muted">just received</p>
                </div>
              </div>
              <span className="shrink-0 font-bold text-emerald-700 dark:text-emerald-300">
                KES {f.amount.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>

      {!paid && (
        <div className="card mt-5 border-l-4 border-amber-500">
          <h2>🚀 One click from your first payout</h2>
          <p className="mt-1">
            Activate your account with a one-time fee, then start any task below.{" "}
            <strong>Clients are paying right now</strong> — don't miss out.
          </p>
          <Link to="/payment" className="btn mt-3 inline-block">Activate now →</Link>
        </div>
      )}

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="card text-center">
          <p className="text-2xl font-bold text-emerald-700 dark:text-emerald-300">
            KES {totalEarned.toLocaleString()}
          </p>
          <p className="text-xs muted">Available today</p>
        </div>
        <div className="card text-center">
          <p className="text-2xl font-bold">{totalSlots}</p>
          <p className="text-xs muted">Slots open</p>
        </div>
        <div className="card col-span-2 sm:col-span-1 text-center">
          <p className="text-2xl font-bold">~22h</p>
          <p className="text-xs muted">Total work time</p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`cursor-pointer rounded-full border px-3 py-1 text-sm transition active:scale-95 ${
              filter === c
                ? "border-emerald-500 bg-emerald-50 font-bold text-emerald-700 dark:bg-emerald-950/40"
                : "border-indigo-200 dark:border-indigo-800 hover:border-indigo-400"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          onClick={shuffleNow}
          className="cursor-pointer rounded-full border border-indigo-300 px-3 py-1 text-sm font-bold transition hover:bg-indigo-50 active:scale-95 dark:border-indigo-700 dark:hover:bg-indigo-950/40"
        >
          🔀 Shuffle tasks
        </button>
        <label className="flex cursor-pointer items-center gap-2 rounded-full border border-indigo-300 px-3 py-1 text-sm dark:border-indigo-700">
          <input
            type="checkbox"
            checked={autoShuffle}
            onChange={(e) => setAutoShuffle(e.target.checked)}
            className="cursor-pointer"
          />
          Auto-shuffle every 10s
        </label>
        <span className="text-xs muted">
          Showing {pageItems.length} of {filtered.length}
        </span>
      </div>

      <div className="card mt-4">
        <ul className="divide-y divide-indigo-100 dark:divide-indigo-800">
          {pageItems.map((t) => (
            <li key={t.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-bold">{t.title}</p>
                  {t.tag && (
                    <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${TAG_STYLES[t.tag]}`}>
                      {t.tag}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm muted">
                  {t.company} · {t.category}
                </p>
                <p className="mt-1 flex flex-wrap items-center gap-2 text-sm">
                  <span className="font-bold text-emerald-700 dark:text-emerald-300">
                    KES {t.reward.toLocaleString()}
                  </span>
                  <span className="muted">· {t.duration}</span>
                  <span className="rounded-full bg-rose-100 px-2 py-0.5 text-xs font-bold text-rose-700 dark:bg-rose-900/40 dark:text-rose-300">
                    {t.slots} slots left
                  </span>
                </p>
              </div>
              <button
                onClick={() => startTask(t)}
                className="btn w-full sm:w-auto sm:min-w-[140px]"
              >
                {paid ? "Start task →" : "🔒 Start task"}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {totalPages > 1 && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-1.5">
          <button
            onClick={() => goPage(safePage - 1)}
            disabled={safePage === 1}
            className="cursor-pointer rounded-lg border border-indigo-200 px-3 py-1.5 text-sm transition hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-indigo-800 dark:hover:bg-indigo-950/40"
          >
            ← Prev
          </button>

          {pageNumbers().map((n, i) =>
            n === "…" ? (
              <span key={`e${i}`} className="px-2 text-sm muted">…</span>
            ) : (
              <button
                key={n}
                onClick={() => goPage(n)}
                aria-current={n === safePage ? "page" : undefined}
                className={`min-w-[36px] cursor-pointer rounded-lg border px-3 py-1.5 text-sm transition ${
                  n === safePage
                    ? "border-emerald-500 bg-emerald-500 font-bold text-white"
                    : "border-indigo-200 hover:bg-indigo-50 dark:border-indigo-800 dark:hover:bg-indigo-950/40"
                }`}
              >
                {n}
              </button>
            )
          )}

          <button
            onClick={() => goPage(safePage + 1)}
            disabled={safePage === totalPages}
            className="cursor-pointer rounded-lg border border-indigo-200 px-3 py-1.5 text-sm transition hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-indigo-800 dark:hover:bg-indigo-950/40"
          >
            Next →
          </button>
        </div>
      )}

      <p className="mt-6 text-center text-sm muted">
        Page {safePage} of {totalPages} · New tasks are added daily. Activate once — then start as many as you like.
      </p>
    </div>
  );
}