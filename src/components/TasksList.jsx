import { useNavigate } from "react-router-dom";

const DUMMY_TASKS = [
  { id: "d1", title: "Data entry — 50 rows",        reward: "KES 300", duration: "~30 min" },
  { id: "d2", title: "Transcribe 2-min audio",      reward: "KES 450", duration: "~20 min" },
  { id: "d3", title: "Translate 1 page EN → SW",    reward: "KES 600", duration: "~45 min" },
  { id: "d4", title: "Label 30 images",             reward: "KES 350", duration: "~25 min" },
];

export default function TasksList({ paid, config, onRequestActivation }) {
  const navigate = useNavigate();

  function startTask(task) {
    if (!paid) {
      onRequestActivation(task);   // opens the activation prompt
      return;
    }
    // Paid → real start. For now, dummy navigation.
    navigate(`/tasks/${task.id}`);
  }

  return (
    <div className="card">
      {!paid && (
        <p className="mb-3 text-sm text-amber-700 dark:text-amber-300">
          Preview tasks — activate your account to start working.
        </p>
      )}

      <ul className="divide-y divide-indigo-100 dark:divide-indigo-800">
        {DUMMY_TASKS.map((t) => (
          <li key={t.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
            <div>
              <p className="font-bold">{t.title}</p>
              <p className="text-sm muted">{t.reward} · {t.duration}</p>
            </div>
            <button
              onClick={() => startTask(t)}
              className={paid ? "btn" : "btn opacity-80"}
            >
              {paid ? "Start task" : "🔒 Start task"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}