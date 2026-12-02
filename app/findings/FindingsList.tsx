
"use client"

import { useState } from "react"

export default function FindingsList({ findings }: { findings: any[] }) {
  const [visibleCount, setVisibleCount] = useState(10)
  const [severityFilter, setSeverityFilter] = useState<string>("All")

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

  return (
    <main className="w-full min-h-screen bg-transparent text-foreground font-hacker px-4 sm:px-6 py-12 sm:py-16 animate-fadeIn">

      <div className="max-w-6xl mx-auto">

        {/* ========================= */}
        {/* HEADING                   */}
        {/* ========================= */}

        <div className="w-full flex justify-center mb-10 sm:mb-12">
          <div className="relative px-8 py-4 rounded-xl border border-surface-border bg-surface/70 shadow-lg shadow-black/10 backdrop-blur-sm">

            <div className="absolute inset-0 rounded-xl bg-accent/5 blur-xl pointer-events-none" />

            <h1 className="relative text-2xl sm:text-3xl font-bold text-accent text-center tracking-wide">
              Findings
            </h1>

            <p className="relative text-muted text-[10px] sm:text-xs text-center mt-2 tracking-wider">
              SECURITY RESEARCH & VULNERABILITY DISCLOSURES
            </p>

          </div>
        </div>

        {/* ========================= */}
        {/* FILTER & COUNT            */}
        {/* ========================= */}

        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">

          <div className="flex items-center gap-3">

            <label
              htmlFor="severity"
              className="text-xs sm:text-sm font-semibold text-muted"
            >
              Filter by severity
            </label>

            <select
              id="severity"
              value={severityFilter}
              onChange={(e) => {
                setSeverityFilter(e.target.value)
                setVisibleCount(10)
              }}
              className="
                bg-surface
                text-foreground
                text-xs sm:text-sm
                px-3 py-2
                rounded-lg
                border border-surface-border
                hover:border-accent/50
                focus:outline-none
                focus:ring-2 focus:ring-accent/30
                focus:border-accent
                transition-all duration-300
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

          </div>

          <div className="text-xs sm:text-sm text-muted">
            Showing{" "}
            <span className="text-foreground font-semibold">
              {visibleFindings.length}
            </span>{" "}
            of{" "}
            <span className="text-foreground font-semibold">
              {filteredFindings.length}
            </span>{" "}
            findings
          </div>

        </div>

        {/* ========================= */}
        {/* FINDINGS TABLE            */}
        {/* ========================= */}

        <div className="
          w-full
          overflow-x-auto
          rounded-xl
          border border-surface-border
          bg-surface/50
          shadow-xl shadow-black/10
          backdrop-blur-sm
          scroll-smooth
          [touch-action:pan-x_pan-y]
        ">

          <table className="w-full min-w-[900px] text-left border-collapse">

            {/* Table header */}
            <thead>
              <tr className="bg-surface border-b border-surface-border">

                <th className="px-6 py-5 text-xs font-semibold uppercase tracking-wider text-muted whitespace-nowrap">
                  Severity
                </th>

                <th className="px-6 py-5 text-xs font-semibold uppercase tracking-wider text-muted whitespace-nowrap">
                  Issue
                </th>

                <th className="px-6 py-5 text-xs font-semibold uppercase tracking-wider text-muted whitespace-nowrap">
                  Platform
                </th>

                <th className="px-6 py-5 text-xs font-semibold uppercase tracking-wider text-muted whitespace-nowrap">
                  Protocol
                </th>

                <th className="px-6 py-5 text-xs font-semibold uppercase tracking-wider text-muted whitespace-nowrap">
                  Contest
                </th>

                <th className="px-6 py-5 text-xs font-semibold uppercase tracking-wider text-muted whitespace-nowrap">
                  Report
                </th>

                <th className="px-6 py-5 text-xs font-semibold uppercase tracking-wider text-muted whitespace-nowrap">
                  Date
                </th>

              </tr>
            </thead>

            {/* Table body */}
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

                  {/* Severity */}
                  <td className="px-6 py-5 whitespace-nowrap">

                    <span className={`
                      inline-flex items-center
                      px-3 py-1.5
                      rounded-md
                      border
                      text-[11px]
                      font-semibold
                      tracking-wide
                      ${getSeverityStyle(f.severity)}
                    `}>
                      {f.severity}
                    </span>

                  </td>

                  {/* Issue */}
                  <td className="px-6 py-5 min-w-[280px] max-w-[380px]">

                    <span className="
                      text-sm
                      font-medium
                      text-foreground
                      leading-relaxed
                      group-hover:text-accent
                      transition-colors duration-300
                    ">
                      {f.title}
                    </span>

                  </td>

                  {/* Platform */}
                  <td className="px-6 py-5 whitespace-nowrap">
                    <span className="text-sm text-muted">
                      {f.platform || "-"}
                    </span>
                  </td>

                  {/* Protocol */}
                  <td className="px-6 py-5 whitespace-nowrap">
                    <span className="text-sm text-foreground/80">
                      {f.protocol || "-"}
                    </span>
                  </td>

                  {/* Contest */}
                  <td className="px-6 py-5 whitespace-nowrap">

                    {f.contestLink ? (
                      <a
                        href={f.contestLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          inline-flex items-center gap-1.5
                          text-sm font-medium
                          text-accent
                          hover:text-accent-hover
                          transition-colors duration-200
                        "
                      >
                        Contest
                        <span className="text-xs opacity-70">↗</span>
                      </a>
                    ) : (
                      <span className="text-muted/50">—</span>
                    )}

                  </td>

                  {/* Report */}
                  <td className="px-6 py-5 whitespace-nowrap">

                    {f.pocLink ? (
                      <a
                        href={f.pocLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          inline-flex items-center gap-1.5
                          text-sm font-medium
                          text-accent
                          hover:text-accent-hover
                          transition-colors duration-200
                        "
                      >
                        Report
                        <span className="text-xs opacity-70">↗</span>
                      </a>
                    ) : (
                      <span className="text-muted/50">—</span>
                    )}

                  </td>

                  {/* Date */}
                  <td className="px-6 py-5 whitespace-nowrap">

                    <span className="text-sm text-muted tabular-nums">
                      {f.date ? new Date(f.date).toLocaleDateString() : "-"}
                    </span>

                  </td>

                </tr>

              ))}

              {/* Empty state */}
              {visibleFindings.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-16 text-center"
                  >
                    <p className="text-muted text-sm">
                      No findings found for this severity.
                    </p>
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

        {/* ========================= */}
        {/* PAGINATION BUTTONS        */}
        {/* ========================= */}

        {(hasMore || visibleCount > 10) && (

          <div className="flex justify-center items-center gap-4 sm:gap-6 mt-10">

            {hasMore && (
              <button
                onClick={() => setVisibleCount((prev) => prev + 10)}
                className="
                  px-6 py-3
                  rounded-lg
                  bg-accent
                  text-[#101113]
                  text-sm
                  font-semibold
                  tracking-wide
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
                  px-6 py-3
                  rounded-lg
                  border border-surface-border
                  bg-surface
                  text-foreground
                  text-sm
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
