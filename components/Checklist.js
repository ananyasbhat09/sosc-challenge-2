"use client";

import { useState } from "react";

const CHECKLIST_ITEMS = [
  { id: "read-readme", text: "Read the repository README." },
  {
    id: "read-contributing",
    text: "Read the contribution guidelines, if available.",
  },
  { id: "explore-issues", text: "Explore the good first issues." },
  { id: "choose-issue", text: "Choose an issue to work on." },
  { id: "fork", text: "Fork the repository." },
  { id: "clone-branch", text: "Clone your fork and create a new branch." },
  { id: "make-changes", text: "Make your changes and test them." },
  { id: "pull-request", text: "Submit a pull request." },
];

/**
 * Interactive beginner checklist for making a first open-source contribution.
 * Progress is kept in local React state only, so it resets for each analysis.
 */
export default function Checklist({ hasContributing }) {
  // Array of ids for the items the user has ticked.
  const [completed, setCompleted] = useState([]);

  function toggleItem(id) {
    setCompleted((previous) =>
      previous.includes(id)
        ? previous.filter((itemId) => itemId !== id)
        : [...previous, id]
    );
  }

  const total = CHECKLIST_ITEMS.length;
  const done = completed.length;
  const percent = Math.round((done / total) * 100);

  return (
    <section aria-label="Contribution checklist">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-semibold tracking-wide text-slate-700 uppercase">
          Contribution checklist
        </h2>
        <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
          {done} of {total} completed
        </span>
      </div>

      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={done}
        aria-label="Checklist progress"
        className="mb-4 h-2 w-full overflow-hidden rounded-full bg-slate-100"
      >
        <div
          className="h-full rounded-full bg-emerald-500 transition-all duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>

      {!hasContributing && (
        <p className="mb-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900">
          <span className="font-semibold">No CONTRIBUTING.md found.</span>{" "}
          That&apos;s okay — you can still continue! Check the README and the
          repository&apos;s issues for guidance.
        </p>
      )}

      <ul className="space-y-2">
        {CHECKLIST_ITEMS.map((item) => {
          const isChecked = completed.includes(item.id);

          return (
            <li key={item.id}>
              <label
                htmlFor={`checklist-${item.id}`}
                className={`flex cursor-pointer items-start gap-3 rounded-lg border px-4 py-3 transition ${
                  isChecked
                    ? "border-emerald-200 bg-emerald-50/60"
                    : "border-slate-200 bg-slate-50 hover:border-slate-300"
                }`}
              >
                <input
                  id={`checklist-${item.id}`}
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleItem(item.id)}
                  className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-emerald-600"
                />
                <span
                  className={`text-sm leading-6 ${
                    isChecked
                      ? "text-slate-400 line-through"
                      : "text-slate-700"
                  }`}
                >
                  {item.text}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
