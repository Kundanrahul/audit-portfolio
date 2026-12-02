
"use client"

import { useState } from "react"

export default function FindingsList({ findings }: { findings: any[] }) {
  const [visibleCount, setVisibleCount] = useState(10)
  const [severityFilter, setSeverityFilter] = useState("All")

  // Treat Info and Informational as the same severity.
  const normalizeSeverity = (severity?: string) => {
    const value = severity?.trim().toLowerCase() || ""

    if (value === "info" || value === "informational") {
      return "informational"
    }

    return value
  }

  const filteredFindings =
    severityFilter === "All"
      ? findings
      : findings.filter(
          (f: any) =>
            normalizeSeverity(f.severity) ===
            normalizeSeverity(severityFilter)
        )

  const visibleFindings = filteredFindings.slice(0, visibleCount)
  const hasMore = filteredFindings.length > visibleCount

  const getSeverityStyle = (severity?: string) => {
    switch (normalizeSeverity(severity)) {
      case "critical":
        return "bg-red-500/10 text-red-400 border-red-500/20"

      case "high":
        return "bg-rose-500/10 text-rose-400 border-rose-500/20"

      case "medium":
        return "bg-amber-500/10 text-amber-400 border-amber-500/20"

      case "low":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"

      case "informational":
        return "bg-slate-500/10 text-slate-300 border-slate-500/20"

      default:
        return "bg-slate-500/10 text-slate-300 border-slate-500/20"
    }
  }

  const formatDate = (date?: string) => {
    if (!date) return "-"

    const parsedDate = new Date(date)

    return Number.isNaN(parsedDate.getTime())
      ? "-"
      : parsedDate.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
  }

  return (
    <main className="w-full min-h-screen bg-transparent text-foreground px-4 sm:px-6 py-10 sm:py-14 animate-fadeIn">
      <div className="max-w-6xl mx-auto">

  {/* HEADING — BOXED DESIGN */}

<div className="flex justify-center mb-9 sm:mb-12">
  <div className="
    relative
    w-full sm:w-auto
    px-6 sm:px-8
    py-4
    rounded-xl
    border border-surface-border
    bg-surface/70
    shadow-lg shadow-black/10
    backdrop-blur-sm
  ">
    <div className="
      absolute inset-0
      rounded-xl
      bg-accent/5
      blur-xl
      pointer-events-none
    " />

    <h1 className="
      relative
      font-hacker
      text-lg sm:text-xl lg:text-2xl
      font-semibold
      tracking-normal
      text-accent
      text-center
    ">
      FINDINGS
    </h1>

    <p className="
      relative
      mt-2
      text-muted
      text-[9px] sm:text-xs
      text-center
      tracking-[0.15em]
    ">
      SECURITY RESEARCH & VULNERABILITY DISCLOSURES
    </p>
  </div>
</div>

        {/* FILTER AND COUNT */}

        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

          {/* FILTER */}

          <div className="flex items-end justify-between gap-4 sm:block">
            <div>
              <label
                htmlFor="severity"
                className="
                  mb-2 block
                  text-[10px] sm:text-xs
                  font-semibold
                  uppercase
                  tracking-[0.12em]
                  text-muted
                "
              >
                Filter by severity
              </label>

              <div className="relative w-[180px] sm:w-56">
                <select
                  id="severity"
                  value={severityFilter}
                  onChange={(e) => {
                    setSeverityFilter(e.target.value)
                    setVisibleCount(10)
                  }}
                  className="
                    h-10 sm:h-11
                    w-full
                    appearance-none
                    rounded-lg
                    border border-surface-border
                    bg-surface
                    pl-3 pr-9
                    text-xs sm:text-sm
                    font-medium
                    text-foreground
                    shadow-sm shadow-black/10
                    outline-none
                    cursor-pointer
                    transition-all duration-200
                    hover:border-accent/40
                    hover:bg-surface-card
                    focus:border-accent/70
                    focus:ring-2
                    focus:ring-accent/15
                    focus:bg-surface-card
                    active:border-accent/70
                  "
                >
                  <option value="All">All severities</option>
                  <option value="Critical">Critical</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                  <option value="Informational">Informational</option>
                </select>

                <div className="
                  pointer-events-none
                  absolute inset-y-0 right-3
                  flex items-center
                  text-muted
                  transition-colors
                ">
                  <svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m7 10 5 5 5-5" />
                  </svg>
                </div>
              </div>
            </div>

            {/* MOBILE RESULT COUNT */}

            <div className="sm:hidden pb-0.5 text-right">
              <span className="block text-[9px] uppercase tracking-wider text-muted">
                Entries
              </span>
              <span className="text-xs font-semibold tabular-nums text-foreground">
                {visibleFindings.length}
                <span className="mx-1 text-muted">/</span>
                {filteredFindings.length}
              </span>
            </div>
          </div>

          {/* DESKTOP RESULT COUNT */}

          <div className="
            hidden sm:flex
            items-center justify-end gap-3
            text-xs sm:text-sm
            text-muted
          ">
            <span>Research entries</span>

            <span className="
              rounded-lg
              border border-surface-border
              bg-surface
              px-3 py-1.5
              text-foreground
              tabular-nums
            ">
              <span className="font-semibold">
                {visibleFindings.length}
              </span>
              <span className="mx-1 text-muted">/</span>
              {filteredFindings.length}
            </span>
          </div>
        </div>

        {/* MOBILE FINDING CARDS */}

        <div className="grid grid-cols-1 gap-4 md:hidden">
          {visibleFindings.map((f: any) => (
            <article
              key={f._id}
              className="
                group relative overflow-hidden
                rounded-xl
                border border-surface-border
                bg-surface/80
                shadow-lg shadow-black/10
                transition-all duration-300
                hover:border-accent/40
                hover:bg-surface-card
              "
            >
              <div className="
                absolute left-0 right-0 top-0
                h-px
                bg-gradient-to-r
                from-transparent via-accent/30 to-transparent
              " />

              <div className="p-4 sm:p-5">

                {/* SEVERITY AND DATE */}

                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className={`
                    inline-flex items-center gap-2
                    rounded-md border
                    px-2.5 py-1
                    text-[10px]
                    font-semibold
                    uppercase tracking-wider
                    ${getSeverityStyle(f.severity)}
                  `}>
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {f.severity || "Unspecified"}
                  </span>

                  <span className="whitespace-nowrap text-[11px] tabular-nums text-muted">
                    {formatDate(f.date)}
                  </span>
                </div>

                {/* FINDING TITLE */}

                <h2 className="
                  break-words
                  text-sm sm:text-base
                  font-semibold
                  leading-relaxed
                  tracking-tight
                  text-foreground
                  transition-colors duration-200
                  group-hover:text-accent
                ">
                  {f.title}
                </h2>

                {/* METADATA */}

                <div className="
                  mt-5 grid grid-cols-2 gap-3
                  border-t border-surface-border/80
                  pt-4
                ">
                  <div className="min-w-0">
                    <p className="mb-1.5 text-[9px] uppercase tracking-[0.15em] text-muted">
                      Platform
                    </p>

                    <p className="truncate text-xs font-medium text-foreground/90">
                      {f.platform || "-"}
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="mb-1.5 text-[9px] uppercase tracking-[0.15em] text-muted">
                      Protocol
                    </p>

                    <p className="truncate text-xs font-medium text-foreground/90">
                      {f.protocol || "-"}
                    </p>
                  </div>
                </div>

                {/* ACTIONS */}

                <div className="
                  mt-5 flex items-center gap-3
                  border-t border-surface-border/80
                  pt-4
                ">
                  {f.contestLink ? (
                    <a
                      href={f.contestLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        flex flex-1 items-center justify-center gap-2
                        rounded-lg
                        border border-surface-border
                        bg-background/50
                        px-3 py-2.5
                        text-xs font-semibold
                        text-foreground/80
                        transition-all duration-200
                        hover:border-accent/50
                        hover:bg-accent/5
                        hover:text-accent
                      "
                    >
                      Contest
                      <span className="text-accent">↗</span>
                    </a>
                  ) : (
                    <div className="
                      flex-1 rounded-lg
                      border border-surface-border/50
                      bg-background/30
                      px-3 py-2.5
                      text-center text-xs text-muted/50
                    ">
                      No contest link
                    </div>
                  )}

                  {f.pocLink ? (
                    <a
                      href={f.pocLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        flex flex-1 items-center justify-center gap-2
                        rounded-lg
                        border border-accent/30
                        bg-accent/10
                        px-3 py-2.5
                        text-xs font-semibold
                        text-accent
                        transition-all duration-200
                        hover:border-accent/60
                        hover:bg-accent/15
                      "
                    >
                      View Report
                      <span>↗</span>
                    </a>
                  ) : (
                    <div className="
                      flex-1 rounded-lg
                      border border-surface-border/50
                      bg-background/30
                      px-3 py-2.5
                      text-center text-xs text-muted/50
                    ">
                      No report link
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* DESKTOP FINDINGS TABLE */}

        <div className="
          hidden md:block
          w-full overflow-x-auto
          rounded-xl
          border border-surface-border
          bg-surface/50
          shadow-xl shadow-black/10
          backdrop-blur-sm
        ">
          <table className="w-full min-w-[900px] border-collapse text-left">

            <thead>
              <tr className="border-b border-surface-border bg-surface">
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
                    className="
                      whitespace-nowrap
                      px-6 py-5
                      text-xs font-semibold
                      uppercase tracking-wider
                      text-muted
                    "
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
                    transition-colors duration-200
                    hover:bg-accent/[0.045]
                  "
                >
                  <td className="whitespace-nowrap px-6 py-5">
                    <span className={`
                      inline-flex items-center
                      rounded-md border
                      px-3 py-1.5
                      text-[10px] font-semibold
                      uppercase tracking-wide
                      ${getSeverityStyle(f.severity)}
                    `}>
                      {f.severity || "Unspecified"}
                    </span>
                  </td>

                  <td className="min-w-[280px] max-w-[380px] px-6 py-5">
                    <span className="
                      text-sm font-medium
                      leading-relaxed
                      text-foreground
                      transition-colors duration-200
                      group-hover:text-accent
                    ">
                      {f.title}
                    </span>
                  </td>

                  <td className="whitespace-nowrap px-6 py-5">
                    <span className="text-sm text-muted">
                      {f.platform || "-"}
                    </span>
                  </td>

                  <td className="whitespace-nowrap px-6 py-5">
                    <span className="text-sm text-foreground/80">
                      {f.protocol || "-"}
                    </span>
                  </td>

                  <td className="whitespace-nowrap px-6 py-5">
                    {f.contestLink ? (
                      <a
                        href={f.contestLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          inline-flex items-center gap-1.5
                          text-sm font-medium
                          text-muted
                          transition-colors duration-200
                          hover:text-accent
                        "
                      >
                        Contest <span className="text-xs opacity-70">↗</span>
                      </a>
                    ) : (
                      <span className="text-muted/50">—</span>
                    )}
                  </td>

                  <td className="whitespace-nowrap px-6 py-5">
                    {f.pocLink ? (
                      <a
                        href={f.pocLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          inline-flex items-center gap-1.5
                          text-sm font-medium
                          text-accent
                          transition-colors duration-200
                          hover:text-accent-hover
                        "
                      >
                        Report <span className="text-xs opacity-70">↗</span>
                      </a>
                    ) : (
                      <span className="text-muted/50">—</span>
                    )}
                  </td>

                  <td className="whitespace-nowrap px-6 py-5">
                    <span className="text-sm tabular-nums text-muted">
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
            rounded-xl
            border border-surface-border
            bg-surface/60
            px-5 py-16
            text-center
          ">
            <div className="mb-3 text-2xl text-muted/60">⌕</div>

            <h3 className="mb-1 text-sm font-semibold text-foreground">
              No findings found
            </h3>

            <p className="text-xs text-muted">
              Try selecting another severity filter.
            </p>
          </div>
        )}

        {/* PAGINATION */}

        {(hasMore || visibleCount > 10) && (
          <div className="
            mt-8 sm:mt-10
            flex items-center justify-center
            gap-3 sm:gap-6
          ">
            {hasMore && (
              <button
                onClick={() => setVisibleCount((prev) => prev + 10)}
                className="
                  flex-1 sm:flex-none
                  rounded-lg
                  bg-accent
                  px-6 py-3
                  text-xs sm:text-sm
                  font-bold tracking-wide
                  text-[#101113]
                  shadow-lg shadow-accent/10
                  transition-all duration-200
                  hover:-translate-y-0.5
                  hover:bg-accent-hover
                  hover:shadow-accent/20
                  active:translate-y-0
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
                  rounded-lg
                  border border-surface-border
                  bg-surface
                  px-6 py-3
                  text-xs sm:text-sm
                  font-semibold
                  text-foreground
                  transition-all duration-200
                  hover:-translate-y-0.5
                  hover:border-accent/60
                  hover:text-accent
                  active:translate-y-0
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
