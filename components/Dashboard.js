import Checklist from "@/components/Checklist";

/**
 * Displays the result returned by /api/analyze:
 * basic repository info, README.md / CONTRIBUTING.md / LICENSE checks,
 * open issues labelled "good first issue", and a contribution checklist.
 */
export default function Dashboard({ result }) {
  const { repository, files, issues = [] } = result;
  const contributingFile = files.find(
    (file) => file.name === "CONTRIBUTING.md"
  );
  const hasContributing = Boolean(contributingFile?.found);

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

      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="text-sm font-semibold tracking-wide text-slate-700 uppercase">
            Good first issues
          </h2>
          <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
            {issues.length} open
          </span>
        </div>

        {issues.length === 0 ? (
          <p className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-600">
            No open issues labelled &ldquo;good first issue&rdquo; right now.
            This is normal for some repositories — explore their issue tracker
            or check back later.
          </p>
        ) : (
          <ul className="space-y-3">
            {issues.map((issue) => (
              <li
                key={issue.number}
                className="rounded-lg border border-slate-200 bg-white p-4 transition hover:border-emerald-300"
              >
                <a
                  href={issue.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-wrap items-baseline gap-x-2 gap-y-1"
                >
                  <span className="font-mono text-sm text-slate-500">
                    #{issue.number}
                  </span>
                  <span className="font-semibold text-slate-900 group-hover:text-emerald-700 group-hover:underline">
                    {issue.title}
                  </span>
                </a>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {issue.preview}
                </p>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <ul
                    aria-label={`Labels for issue #${issue.number}`}
                    className="flex flex-wrap gap-1.5"
                  >
                    {issue.labels.map((label) => (
                      <li
                        key={label.name}
                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700"
                      >
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full"
                          style={{
                            backgroundColor: label.color
                              ? `#${label.color}`
                              : "#94a3b8",
                          }}
                        />
                        {label.name}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={issue.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium whitespace-nowrap text-emerald-700 hover:text-emerald-900 hover:underline"
                  >
                    View issue ↗
                  </a>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Checklist hasContributing={hasContributing} />
    </section>
  );
}
