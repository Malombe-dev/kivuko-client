import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const WORK = [
  ["Language lessons", "One-to-one online lessons in Swahili, Yoruba, Amharic and more — clients pay by the hour.", "🎓"],
  ["Transcription", "Turn audio and video into clean, accurate text. Flexible hours, paid per file.", "🎧"],
  ["Translation", "Translate between English and African languages for real, paying clients.", "🌍"],
  ["Data annotation", "Label text, images and audio to client guidelines. No experience needed.", "🏷️"],
];

const STEPS = [
  ["Create a free account", "Tell us what work you want and how you'd like to be paid. Takes 60 seconds — no card needed.", "1"],
  ["Activate once", "A small one-time fee unlocks every task on the board. Under a minute to pay.", "2"],
  ["Work and get paid", "Accept only tasks you like. Get paid straight to M-Pesa or bank — fast.", "3"],
];

const FAQ = [
  ["Is work guaranteed?", "No — an account does not guarantee work or earnings. But we send you matching tasks as soon as they go live, and clients are paying daily."],
  ["Is it free to sign up?", "Yes. Creating an account is 100% free. You only pay a one-time activation fee when you're ready to start tasks."],
  ["Who sees my details?", "We share your profile with clients only if you allow it. You can change this at any time from your dashboard."],
  ["How do I get paid?", "Mobile money (M-Pesa), bank transfer or PayPal — you choose when you sign up. Most workers get paid within minutes of finishing."],
  ["When can I start working?", "As soon as your account is activated — under a minute. Tasks are already waiting on the board."],
  ["Is my money safe?", "Yes. Payments are processed by IntaSend, a licensed payment provider. We never see or store your M-Pesa PIN."],
];

const STATS = [
  ["12,400+", "Tasks completed"],
  ["KES 8.2M+", "Paid to workers"],
  ["4.8★", "Average rating"],
];

const TICKER = [
  ["Amina W.", 1000, "Nairobi"],
  ["Brian K.", 750, "Kisumu"],
  ["Faith N.", 1500, "Mombasa"],
  ["Joseph M.", 900, "Nakuru"],
  ["Grace A.", 1200, "Eldoret"],
  ["Peter O.", 600, "Thika"],
  ["Mary W.", 850, "Nyeri"],
];

const WHY_US = [
  ["⚡", "Fast mobile money payouts", "Get paid straight to M-Pesa or your bank — no waiting weeks. Most workers receive money within minutes of finishing a task."],
  ["🔒", "Secure payments", "Payments are processed by IntaSend, a licensed provider. We never see your M-Pesa PIN and never store your card details."],
  ["🌍", "Real clients, real work", "No bots, no pyramid schemes. Tasks come from verified US and European clients looking for African language talent."],
  ["📱", "Work from anywhere", "All you need is a phone and an internet connection. No laptop, no office, no commute."],
  ["💬", "Support in your language", "Our support team speaks Swahili, English, Yoruba, Amharic and more — ask for help any time."],
  ["🚀", "Start in under a minute", "Sign up free, activate once, and start picking tasks immediately. No interviews, no CVs, no waiting."],
];

const TESTIMONIALS = [
  ["Amina W.", "Nairobi", "I started with just my phone. Now I transcribe Swahili audio for US clients and earn more than my old job.", 12400],
  ["Brian K.", "Kisumu", "The activation fee felt risky — but I made it back on my very first task. Payouts hit M-Pesa in minutes.", 8500],
  ["Faith N.", "Mombasa", "I do translation on my lunch break. It's flexible and the clients actually pay on time.", 15000],
];

const TRUST_BADGES = ["🔒 IntaSend-secured", "🇰🇪 M-Pesa payouts", "💬 Real human support", "✅ Verified clients"];

export default function Home() {
  const [tab, setTab] = useState(0);
  const [tickerIndex, setTickerIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [toast, setToast] = useState(null);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTickerIndex((i) => (i + 1) % TICKER.length), 3000);
    return () => clearInterval(id);
  }, []);

  // Floating "just paid" toast — appears every ~12s
  useEffect(() => {
    let timeout;
    const show = () => {
      const [name, amount, city] = TICKER[Math.floor(Math.random() * TICKER.length)];
      setToast({ name, amount, city });
      timeout = setTimeout(() => {
        setToast(null);
        timeout = setTimeout(show, 8000);
      }, 5000);
    };
    timeout = setTimeout(show, 5000);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setTestimonialIndex((i) => (i + 1) % TESTIMONIALS.length), 6000);
    return () => clearInterval(id);
  }, []);

  const [name, amount, city] = TICKER[tickerIndex];
  const [tName, tCity, tQuote, tEarned] = TESTIMONIALS[testimonialIndex];

  return (
    <>
      {/* HERO */}
      <header className="relative overflow-hidden bg-brand px-5 pt-10 pb-20 text-white">
        <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-sun opacity-20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-emerald-400 opacity-20 blur-3xl" />

        <div className="relative mx-auto max-w-4xl">
          <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold backdrop-blur">
            🇰🇪 Built for African talent · Clients in the USA
          </span>

          <h1 className="mt-4 max-w-[16ch] text-4xl leading-tight font-bold sm:text-6xl">
            Turn your language skills into <span className="text-sun">real income</span>
          </h1>

          <p className="my-5 max-w-xl text-lg opacity-90">
            Teaching, transcription, translation and data annotation — paid in KES,
            straight to your phone. <strong>Clients are hiring right now.</strong>
          </p>

          <div className="flex flex-wrap gap-3">
            <Link to="/signup" className="btn bg-sun text-ink hover:brightness-110">
              Start earning — it's free →
            </Link>
            <Link to="/login" className="btn bg-white/10 backdrop-blur hover:bg-white/20">
              I already have an account
            </Link>
          </div>

          <p className="mt-3 text-sm opacity-75">
            ✅ Signing up is free · ✅ No card required · ✅ 60 seconds to start
          </p>

          {/* Live payout ticker */}
          <div className="mt-8 inline-flex flex-wrap items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 backdrop-blur">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <span className="text-sm">
              <strong>{name}</strong> from {city} just got paid{" "}
              <strong className="text-emerald-300">KES {amount.toLocaleString()}</strong>
            </span>
          </div>
        </div>
      </header>

      {/* STATS */}
      <div className="mx-auto -mt-10 max-w-4xl px-5">
        <div className="card grid grid-cols-3 gap-2 text-center">
          {STATS.map(([value, label]) => (
            <div key={label} className="px-2 py-2">
              <p className="text-xl font-bold sm:text-2xl">{value}</p>
              <p className="text-xs muted sm:text-sm">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* TRUST BADGES */}
      <div className="mx-auto mt-4 max-w-4xl px-5">
        <div className="flex flex-wrap justify-center gap-2">
          {TRUST_BADGES.map((b) => (
            <span key={b} className="rounded-full border border-indigo-200 px-3 py-1 text-xs dark:border-indigo-800">
              {b}
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-5 pb-16">
        {/* WHY US */}
        <h2 className="mt-12">Why workers choose TalentBridge</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_US.map(([icon, title, text]) => (
            <div key={title} className="card transition hover:-translate-y-1 hover:shadow-lg">
              <span className="text-3xl">{icon}</span>
              <h3 className="mt-2 font-bold">{title}</h3>
              <p className="mt-1 text-sm">{text}</p>
            </div>
          ))}
        </div>

        {/* TYPES OF WORK */}
        <h2 className="mt-12">Types of work</h2>
        <div className="flex flex-wrap gap-2">
          {WORK.map(([name], i) => (
            <button
              key={name}
              aria-pressed={i === tab}
              onClick={() => setTab(i)}
              className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition active:scale-95 sm:text-base ${
                i === tab
                  ? "border-sun bg-sun font-bold text-ink"
                  : "border-indigo-300 dark:border-indigo-700 hover:border-indigo-500"
              }`}
            >
              {WORK[i][2]} {name}
            </button>
          ))}
        </div>
        <div className="card mt-4 flex items-start gap-4">
          <span className="text-4xl">{WORK[tab][2]}</span>
          <div>
            <h3 className="text-xl font-bold">{WORK[tab][0]}</h3>
            <p className="mt-1">{WORK[tab][1]}</p>
          </div>
        </div>

        {/* HOW IT WORKS */}
        <h2 className="mt-12">How it works</h2>
        <ol className="grid gap-4 sm:grid-cols-3">
          {STEPS.map(([title, text, num]) => (
            <li key={title} className="card relative overflow-hidden transition hover:-translate-y-1 hover:shadow-lg">
              <span className="absolute -top-2 -right-1 text-6xl font-black text-indigo-100 dark:text-indigo-900">
                {num}
              </span>
              <div className="relative">
                <h3 className="font-bold">{title}</h3>
                <p className="mt-1 text-sm">{text}</p>
              </div>
            </li>
          ))}
        </ol>

        {/* URGENCY BANNER */}
        <div className="card mt-10 border-l-4 border-rose-500 bg-rose-50 dark:bg-rose-950/40">
          <p className="font-bold">🔥 127 tasks posted this week — 43 still open</p>
          <p className="mt-1 text-sm">
            Clients are actively hiring. Activate your account today and pick your first task before it's gone.
          </p>
        </div>

        {/* TESTIMONIAL */}
        <h2 className="mt-12">Real workers, real payouts</h2>
        <div className="card">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-lg font-bold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
              {tName[0]}
            </span>
            <div className="min-w-0 flex-1">
              <p className="italic">"{tQuote}"</p>
              <p className="mt-2 text-sm font-bold">
                {tName} · {tCity}{" "}
                <span className="font-normal text-emerald-700 dark:text-emerald-300">
                  · earned KES {tEarned.toLocaleString()} so far
                </span>
              </p>
            </div>
          </div>
          <div className="mt-4 flex gap-1">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setTestimonialIndex(i)}
                aria-label={`Show testimonial ${i + 1}`}
                className={`h-1.5 flex-1 cursor-pointer rounded-full transition ${
                  i === testimonialIndex ? "bg-emerald-500" : "bg-indigo-200 dark:bg-indigo-800"
                }`}
              />
            ))}
          </div>
        </div>

        {/* LIVE PAYOUT LIST */}
        <h2 className="mt-12">What people are earning right now</h2>
        <div className="card">
          <ul className="divide-y divide-indigo-100 dark:divide-indigo-800">
            {TICKER.slice(0, 5).map(([n, amt, c], i) => (
              <li key={`${n}-${i}`} className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
                    {n[0]}
                  </span>
                  <div>
                    <p className="text-sm font-bold">{n}</p>
                    <p className="text-xs muted">{c}</p>
                  </div>
                </div>
                <span className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
                  + KES {amt.toLocaleString()}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA BANNER */}
        <div className="card mt-12 bg-gradient-to-br from-indigo-600 to-emerald-600 text-center text-white">
          <h2 className="text-white">Ready to earn from your language?</h2>
          <p className="mx-auto mt-2 max-w-md opacity-90">
            Create a free account, activate once, and start picking tasks today.
            The first payout could be yours in under an hour.
          </p>
          <Link to="/signup" className="btn mt-4 inline-block bg-sun text-ink hover:brightness-110">
            Get started — it's free →
          </Link>
          <p className="mt-3 text-xs opacity-75">
            No card required · Cancel anytime · Real human support
          </p>
        </div>

        {/* FAQ */}
        <h2 className="mt-12">Questions</h2>
        <div className="space-y-3">
          {FAQ.map(([q, a], i) => (
            <div key={q} className="card">
              <button
                onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                className="flex w-full cursor-pointer items-center justify-between text-left font-bold"
                aria-expanded={openFaq === i}
              >
                <span>{q}</span>
                <span
                  className="text-xl transition-transform"
                  style={{ transform: openFaq === i ? "rotate(45deg)" : "none" }}
                >
                  +
                </span>
              </button>
              {openFaq === i && <p className="mt-2 text-sm">{a}</p>}
            </div>
          ))}
        </div>
      </div>

      {/* FLOATING "JUST PAID" TOAST */}
      {toast && (
        <div className="fixed bottom-4 left-4 z-50 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-2xl ring-1 ring-black/10 dark:bg-neutral-900 dark:ring-white/10">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
            {toast.name[0]}
          </span>
          <div className="text-sm">
            <p>
              <strong>{toast.name}</strong> from {toast.city}
            </p>
            <p className="text-emerald-700 dark:text-emerald-300">
              just received <strong>KES {toast.amount.toLocaleString()}</strong>
            </p>
          </div>
        </div>
      )}
    </>
  );
}