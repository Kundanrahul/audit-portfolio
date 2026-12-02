
"use client"

import { useState } from "react"

export default function FindingsList({ findings }: { findings: any[] }) {
  const [visibleCount, setVisibleCount] = useState(10)
  const [severityFilter, setSeverityFilter] = useState("All")

  const filteredFindings =
    severityFilter === "All"
      ? findings
      : findings.filter((f: any) => f.severity === severityFilter)

  const visibleFindings = filteredFindings.slice(0, visibleCount)
  const hasMore = filteredFindings.length > visibleCount

  const getSeverityStyle = (severity: string) => {
    switch (severity?.toLowerCase()) {
      case "critical":
        return "bg-red-500/10 text-red-400 border-red-500/20"

      case "high":
        return "bg-rose-500/10 text-rose-400 border-rose-500/20"

      case "medium":
        return "bg-amber-500/10 text-amber-400 border-amber-500/20"

      case "low":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"

      case "informational":
      case "info":
        return "bg-slate-500/10 text-slate-300 border-slate-500/20"

      default:
        return "bg-slate-500/10 text-slate-300 border-slate-500/20"
    }
  }

  const formatDate = (date: string) => {
    if (!date) return "-"

    const parsedDate = new Date(date)

    return Number.isNaN(parsedDate.getTime())
      ? "-"
      : parsedDate.toLocaleDateString(undefined, {
          day: "numeric",
          month: "short",
          year: "numeric",
        })
  }

  return (
    <main className="w-full min-h-screen bg-transparent text-foreground font-hacker px-4 sm:px-6 py-10 sm:py-14 animate-fadeIn">
      <div className="max-w-6xl mx-auto">

        {/* HEADING */}

        <div className="flex justify-center mb-9 sm:mb-12">
          <div className="relative w-full sm:w-auto px-6 sm:px-8 py-4 rounded-xl border border-surface-border bg-surface/70 shadow-lg shadow-black/10 backdrop-blur-sm">
            <div className="absolute inset-0 rounded-xl bg-accent/5 blur-xl pointer-events-none" />

            <h1 className="relative text-2xl sm:text-3xl font-bold text-accent text-center tracking-wide">
              Findings
            </h1>

            <p className="relative text-muted text-[9px] sm:text-xs text-center mt-2 tracking-[0.15em]">
              SECURITY RESEARCH & VULNERABILITY DISCLOSURES
            </p>
          </div>
        </div>

        {/* FILTER AND COUNT */}

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">

          <div className="w-full sm:w-auto">
            <label
              htmlFor="severity"
              className="block text-xs font-semibold text-muted mb-2 tracking-wide"
            >
              FILTER BY SEVERITY
            </label>

            <div className="relative w-full sm:w-56">
              <select
                id="severity"
                value={severityFilter}
                onChange={(e) => {
                  setSeverityFilter(e.target.value)
                  setVisibleCount(10)
                }}
                className="
                  appearance-none
                  w-full
                  bg-surface
                  text-foreground
                  text-sm
                  px-4 py-3
                  pr-11
                  rounded-xl
                  border border-surface-border
                  shadow-sm
                  hover:border-accent/60
                  hover:bg-surface-card
                  focus:outline-none
                  focus:border-accent
                  focus:ring-2 focus:ring-accent/20
                  transition-all duration-200
                  cursor-pointer
                "
              >
                <option value="All">All severities</option>
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
                <option value="Informational">Informational</option>
              </select>

              <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-muted">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 text-xs sm:text-sm text-muted border-t sm:border-0 border-surface-border pt-3 sm:pt-0">
            <span>Research entries</span>

            <span className="px-3 py-1.5 rounded-lg bg-surface border border-surface-border text-foreground tabular-nums">
              <span className="font-semibold">{visibleFindings.length}</span>
              <span className="text-muted mx-1">/</span>
              {filteredFindings.length}
            </span>
          </div>
        </div>

        {/* MOBILE FINDING CARDS */}

        <div className="grid grid-cols-1 gap-4 md:hidden">

          {visibleFindings.map((f: any, index: number) => (
            <article
              key={f._id}
              className="
                group relative overflow-hidden
                rounded-2xl
                border border-surface-border
                bg-surface/80
                shadow-lg shadow-black/10
                transition-all duration-300
                hover:border-accent/40
                hover:bg-surface-card
                active:scale-[0.99]
              "
            >
              {/* Subtle top accent */}

              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

              <div className="p-4 sm:p-5">

                {/* Severity and date */}

                <div className="flex items-center justify-between gap-3 mb-4">

                  <span
                    className={`
                      inline-flex items-center gap-2
                      px-3 py-1.5
                      rounded-lg border
                      text-[10px] font-bold
                      uppercase tracking-wider
                      ${getSeverityStyle(f.severity)}
                    `}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current" />
                    {f.severity || "Unknown"}
                  </span>

                  <span className="text-[11px] text-muted tabular-nums whitespace-nowrap">
                    {formatDate(f.date)}
                  </span>

                </div>

                {/* Finding title */}

                <h2 className="
                  text-[15px] sm:text-base
                  font-semibold
                  text-foreground
                  leading-relaxed
                  tracking-tight
                  group-hover:text-accent
                  transition-colors duration-300
                  break-words
                ">
                  {f.title}
                </h2>

                {/* Metadata */}

                <div className="grid grid-cols-2 gap-3 mt-5 pt-4 border-t border-surface-border/80">

                  <div className="min-w-0">
                    <p className="text-[9px] uppercase tracking-[0.15em] text-muted mb-1.5">
                      Platform
                    </p>

                    <p className="text-xs sm:text-sm text-foreground/90 font-medium truncate">
                      {f.platform || "-"}
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="text-[9px] uppercase tracking-[0.15em] text-muted mb-1.5">
                      Protocol
                    </p>

                    <p className="text-xs sm:text-sm text-foreground/90 font-medium truncate">
                      {f.protocol || "-"}
                    </p>
                  </div>

                </div>

                {/* Actions */}

                <div className="flex items-center gap-3 mt-5 pt-4 border-t border-surface-border/80">

                  {f.contestLink ? (
                    <a
                      href={f.contestLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        flex-1 flex items-center justify-center gap-2
                        rounded-lg
                        border border-surface-border
                        bg-background/50
                        px-3 py-3
                        text-xs font-semibold
                        text-foreground/80
                        hover:text-accent
                        hover:border-accent/50
                        hover:bg-accent/5
                        active:scale-[0.98]
                        transition-all duration-200
                      "
                    >
                      Contest
                      <span className="text-accent">↗</span>
                    </a>
                  ) : (
                    <div className="flex-1 rounded-lg border border-surface-border/50 bg-background/30 px-3 py-3 text-center text-xs text-muted/50">
                      No contest link
                    </div>
                  )}

                  {f.pocLink ? (
                    <a
                      href={f.pocLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        flex-1 flex items-center justify-center gap-2
                        rounded-lg
                        border border-accent/30
                        bg-accent/10
                        px-3 py-3
                        text-xs font-semibold
                        text-accent
                        hover:bg-accent/15
                        hover:border-accent/60
                        active:scale-[0.98]
                        transition-all duration-200
                      "
                    >
                      View Report
                      <span>↗</span>
                    </a>
                  ) : (
                    <div className="flex-1 rounded-lg border border-surface-border/50 bg-background/30 px-3 py-3 text-center text-xs text-muted/50">
                      No report link
                    </div>
                  )}

                </div>

              </div>
            </article>
          ))}

        </div>

        {/* DESKTOP / TABLET FINDINGS TABLE */}

        <div className="
          hidden md:block
          w-full overflow-x-auto
          rounded-xl
          border border-surface-border
          bg-surface/50
          shadow-xl shadow-black/10
          backdrop-blur-sm
        ">

          <table className="w-full min-w-[900px] text-left border-collapse">

            <thead>
              <tr className="bg-surface border-b border-surface-border">
                {[
                  "Severity",
                  "Issue",
                  "Platform",
                  "Protocol",
                  "Contest",
                  "Report",
                  "Date",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="px-6 py-5 text-xs font-semibold uppercase tracking-wider text-muted whitespace-nowrap"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-surface-border/70">

              {visibleFindings.map((f: any) => (
                <tr
                  key={f._id}
                  className="
                    group
                    transition-colors duration-300 ease-out
                    hover:bg-accent/[0.045]
                  "
                >

                  <td className="px-6 py-5 whitespace-nowrap">
                    <span
                      className={`
                        inline-flex items-center
                        px-3 py-1.5
                        rounded-md border
                        text-[11px] font-semibold tracking-wide
                        ${getSeverityStyle(f.severity)}
                      `}
                    >
                      {f.severity}
                    </span>
                  </td>

                  <td className="px-6 py-5 min-w-[280px] max-w-[380px]">
                    <span className="
                      text-sm font-medium
                      text-foreground
                      leading-relaxed
                      group-hover:text-accent
                      transition-colors duration-300
                    ">
                      {f.title}
                    </span>
                  </td>

                  <td className="px-6 py-5 whitespace-nowrap">
                    <span className="text-sm text-muted">
                      {f.platform || "-"}
                    </span>
                  </td>

                  <td className="px-6 py-5 whitespace-nowrap">
                    <span className="text-sm text-foreground/80">
                      {f.protocol || "-"}
                    </span>
                  </td>

                  <td className="px-6 py-5 whitespace-nowrap">
                    {f.contestLink ? (
                      <a
                        href={f.contestLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover transition-colors duration-200"
                      >
                        Contest <span className="text-xs opacity-70">↗</span>
                      </a>
                    ) : (
                      <span className="text-muted/50">—</span>
                    )}
                  </td>

                  <td className="px-6 py-5 whitespace-nowrap">
                    {f.pocLink ? (
                      <a
                        href={f.pocLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover transition-colors duration-200"
                      >
                        Report <span className="text-xs opacity-70">↗</span>
                      </a>
                    ) : (
                      <span className="text-muted/50">—</span>
                    )}
                  </td>

                  <td className="px-6 py-5 whitespace-nowrap">
                    <span className="text-sm text-muted tabular-nums">
                      {formatDate(f.date)}
                    </span>
                  </td>

                </tr>
              ))}

            </tbody>
          </table>
        </div>

        {/* EMPTY STATE */}

        {visibleFindings.length === 0 && (
          <div className="
            rounded-2xl
            border border-surface-border
            bg-surface/60
            px-5 py-16
            text-center
          ">
            <div className="text-2xl mb-3 text-muted/60">⌕</div>

            <h3 className="text-sm font-semibold text-foreground mb-1">
              No findings found
            </h3>

            <p className="text-xs text-muted">
              Try selecting another severity filter.
            </p>
          </div>
        )}

        {/* PAGINATION */}

        {(hasMore || visibleCount > 10) && (
          <div className="flex justify-center items-center gap-3 sm:gap-6 mt-8 sm:mt-10">

            {hasMore && (
              <button
                onClick={() => setVisibleCount((prev) => prev + 10)}
                className="
                  flex-1 sm:flex-none
                  px-6 py-3
                  rounded-xl
                  bg-accent
                  text-[#101113]
                  text-xs sm:text-sm
                  font-bold tracking-wide
                  shadow-lg shadow-accent/10
                  hover:bg-accent-hover
                  hover:shadow-accent/20
                  hover:-translate-y-0.5
                  active:translate-y-0
                  transition-all duration-300
                "
              >
                View More
              </button>
            )}

            {visibleCount > 10 && (
              <button
                onClick={() => setVisibleCount(10)}
                className="
                  flex-1 sm:flex-none
                  px-6 py-3
                  rounded-xl
                  border border-surface-border
                  bg-surface
                  text-foreground
                  text-xs sm:text-sm
                  font-semibold
                  hover:border-accent/60
                  hover:text-accent
                  hover:-translate-y-0.5
                  active:translate-y-0
                  transition-all duration-300
                "
              >
                Collapse Back
              </button>
            )}

          </div>
        )}

      </div>
    </main>
  )
}
