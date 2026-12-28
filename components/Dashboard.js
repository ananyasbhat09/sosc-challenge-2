/**
 * Displays the result returned by /api/analyze:
 * basic repository info plus README.md, CONTRIBUTING.md and LICENSE checks.
 */
export default function Dashboard({ result }) {
  const { repository, files } = result;

  return (
    <section
      aria-label="Repository analysis results"
      className="mt-6 space-y-5 border-t border-slate-200 pt-6"
    >
      <div>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <a
            href={repository.htmlUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg font-semibold text-slate-900 hover:text-emerald-700 hover:underline"
          >
            {repository.fullName}
          </a>

          <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
            ★ {repository.stars.toLocaleString()} stars
          </span>
        </div>

        {repository.description && (
          <p className="mt-1 text-sm leading-6 text-slate-600">
            {repository.description}
          </p>
        )}
      </div>

      <div>
        <h2 className="mb-3 text-sm font-semibold tracking-wide text-slate-700 uppercase">
          Repository files
        </h2>

        <ul className="space-y-2">
          {files.map((file) => (
            <li
              key={file.name}
              className={`flex flex-wrap items-center justify-between gap-3 rounded-lg border px-4 py-3 ${
                file.found
                  ? "border-emerald-200 bg-emerald-50/60"
                  : "border-slate-200 bg-slate-50"
              }`}
            >
              <span className="font-mono text-sm font-medium text-slate-800">
                {file.name}
              </span>

              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    file.found
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-slate-200 text-slate-600"
                  }`}
                >
                  {file.found ? "Found" : "Not found"}
                </span>

                {file.found && file.url && (
                  <a
                    href={file.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-emerald-700 hover:text-emerald-900 hover:underline"
                  >
                    View file ↗
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
