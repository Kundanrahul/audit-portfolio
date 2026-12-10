"use client"

import { useEffect, useId, useMemo, useRef, useState } from "react"
import type { KeyboardEvent } from "react"
import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/outline"

/* ------------------------------------------------------------------ */
/* SEVERITY FILTER OPTIONS                                             */
/* ------------------------------------------------------------------ */

const SEVERITY_OPTIONS = [
  { value: "All", label: "All severities", tone: "text-accent" },
  { value: "High", label: "High", tone: "text-rose-400" },
  { value: "Medium", label: "Medium", tone: "text-amber-400" },
  { value: "Low", label: "Low", tone: "text-emerald-400" },
]

const normalizeSeverity = (severity?: string) => {
  return severity?.trim().toLowerCase() || ""
}

/* ------------------------------------------------------------------ */
/* SEVERITY DROPDOWN                                                   */
/* ------------------------------------------------------------------ */

function SeverityFilter({
  value,
  onChange,
  counts,
}: {
  value: string
  onChange: (value: string) => void
  counts: Record<string, number>
}) {
  const id = useId()
  const labelId = `${id}-label`
  const listboxId = `${id}-listbox`
  const optionId = (index: number) => `${id}-option-${index}`

  const selectedIndex = Math.max(
    0,
    SEVERITY_OPTIONS.findIndex((option) => option.value === value)
  )
  const selected = SEVERITY_OPTIONS[selectedIndex]

  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(selectedIndex)

  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLDivElement>(null)

  // Close when clicking or tapping anywhere outside the dropdown
  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    document.addEventListener("pointerdown", handlePointerDown)
    return () => document.removeEventListener("pointerdown", handlePointerDown)
  }, [open])

  const openMenu = () => {
    setActiveIndex(selectedIndex)
    setOpen(true)
  }

  const choose = (index: number) => {
    onChange(SEVERITY_OPTIONS[index].value)
    setOpen(false)
    triggerRef.current?.focus()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = SEVERITY_OPTIONS.length - 1

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault()
        if (!open) openMenu()
        else setActiveIndex((index) => Math.min(index + 1, last))
        break

      case "ArrowUp":
        event.preventDefault()
        if (!open) openMenu()
        else setActiveIndex((index) => Math.max(index - 1, 0))
        break

      case "Home":
        if (open) {
          event.preventDefault()
          setActiveIndex(0)
        }
        break

      case "End":
        if (open) {
          event.preventDefault()
          setActiveIndex(last)
        }
        break

      case "Enter":
      case " ":
        event.preventDefault()
        if (open) choose(activeIndex)
        else openMenu()
        break

      case "Escape":
        if (open) {
          event.preventDefault()
          setOpen(false)
        }
        break

      case "Tab":
        setOpen(false)
        break
    }
  }

  return (
    <div>
      <span
        id={labelId}
        onClick={() => triggerRef.current?.focus()}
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
      </span>

      <div ref={rootRef} className="relative w-[180px] sm:w-56">

        {/* TRIGGER */}

        <div
          ref={triggerRef}
          role="combobox"
          tabIndex={0}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-labelledby={labelId}
          aria-activedescendant={open ? optionId(activeIndex) : undefined}
          onClick={() => (open ? setOpen(false) : openMenu())}
          onKeyDown={handleKeyDown}
          className={`
            flex
            h-10 sm:h-11
            w-full
            cursor-pointer
            select-none
            items-center
            gap-2.5
            rounded-lg
            border
            pl-3 pr-3
            text-xs sm:text-sm
            font-medium
            text-foreground
            shadow-sm shadow-black/10
            outline-none
            transition-all duration-200
            focus-visible:border-accent/70
            focus-visible:ring-2
            focus-visible:ring-accent/15
            ${
              open
                ? "border-accent/60 bg-surface-card ring-2 ring-accent/15"
                : "border-surface-border bg-surface hover:border-accent/40 hover:bg-surface-card"
            }
          `}
        >
          <span
            aria-hidden="true"
            className={`
              h-1.5 w-1.5 shrink-0
              rounded-full
              bg-current
              shadow-[0_0_8px_currentColor]
              ${selected.tone}
            `}
          />

          <span className="flex-1 truncate">
            {selected.label}
          </span>

          <svg
            aria-hidden="true"
            className={`
              h-3.5 w-3.5 shrink-0
              transition-transform duration-200
              ${open ? "rotate-180 text-accent" : "text-muted"}
            `}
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

        {/* MENU */}

        <ul
          id={listboxId}
          role="listbox"
          aria-labelledby={labelId}
          onMouseDown={(event) => event.preventDefault()}
          className={`
            absolute left-0 top-full z-30
            mt-2 w-full
            origin-top
            rounded-lg
            border border-surface-border
            bg-surface-card
            p-1
            shadow-[0_12px_30px_rgba(0,0,0,0.28)]
            transition-all duration-150 ease-out
            ${
              open
                ? "visible translate-y-0 scale-100 opacity-100"
                : "invisible -translate-y-1 scale-[0.98] opacity-0"
            }
          `}
        >
          {SEVERITY_OPTIONS.map((option, index) => {
            const isSelected = index === selectedIndex
            const isActive = open && index === activeIndex
            const count = counts[option.value] ?? 0

            return (
              <li key={option.value} role="none">
                <div
                  id={optionId(index)}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => choose(index)}
                  className={`
                    relative
                    flex h-9
                    cursor-pointer
                    items-center
                    gap-2.5
                    rounded-md
                    pl-3 pr-2.5
                    text-xs sm:text-sm
                    transition-colors duration-150
                    ${isActive ? "bg-accent/[0.08]" : ""}
                    ${
                      isSelected
                        ? "font-semibold text-accent"
                        : count === 0
                          ? "text-muted"
                          : "text-foreground/90"
                    }
                  `}
                >
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-accent"
                    />
                  )}

                  <span
                    aria-hidden="true"
                    className={`
                      h-1.5 w-1.5 shrink-0
                      rounded-full
                      bg-current
                      ${option.tone}
                    `}
                  />

                  <span className="flex-1 truncate">
                    {option.label}
                  </span>

                  <span className="
                    text-xs
                    font-medium
                    tabular-nums
                    text-muted
                  ">
                    {count}
                  </span>
                </div>

                {/* Divider between "All" and the individual severities */}
                {index === 0 && (
                  <div
                    aria-hidden="true"
                    className="mx-2 my-1 h-px bg-surface-border"
                  />
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* FINDINGS LIST                                                       */
/* ------------------------------------------------------------------ */

export default function FindingsList({ findings }: { findings: any[] }) {
  const [visibleCount, setVisibleCount] = useState(10)
  const [severityFilter, setSeverityFilter] = useState("All")
  const [query, setQuery] = useState("")

  const searchId = useId()
  const normalizedQuery = query.trim().toLowerCase()

  const updateQuery = (value: string) => {
    setQuery(value)
    setVisibleCount(10)
  }

  // Findings whose title, protocol or platform match the search
  const searchedFindings = useMemo(() => {
    if (!normalizedQuery) return findings

    return findings.filter((f: any) =>
      [f.title, f.protocol, f.platform].some((field) =>
        String(field ?? "").toLowerCase().includes(normalizedQuery)
      )
    )
  }, [findings, normalizedQuery])

  // Dropdown counts follow the search, so they always match what you'd see
  const severityCounts = useMemo(() => {
    const counts: Record<string, number> = { All: searchedFindings.length }

    for (const option of SEVERITY_OPTIONS) {
      if (option.value === "All") continue

      counts[option.value] = searchedFindings.filter(
        (f: any) =>
          normalizeSeverity(f.severity) === normalizeSeverity(option.value)
      ).length
    }

    return counts
  }, [searchedFindings])

  const filteredFindings =
    severityFilter === "All"
      ? searchedFindings
      : searchedFindings.filter(
          (f: any) =>
            normalizeSeverity(f.severity) ===
            normalizeSeverity(severityFilter)
        )

  const visibleFindings = filteredFindings.slice(0, visibleCount)
  const hasMore = filteredFindings.length > visibleCount

  const getSeverityStyle = (severity?: string) => {
    switch (normalizeSeverity(severity)) {
      case "high":
        return "bg-rose-500/10 text-rose-400 border-rose-500/20"

      case "medium":
        return "bg-amber-500/10 text-amber-400 border-amber-500/20"

      case "low":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"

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
              flex items-center justify-center gap-3
              text-base sm:text-lg
              font-semibold
              uppercase
              tracking-[0.16em]
              text-accent
            ">
              <span aria-hidden="true" className="h-[2px] w-6 rounded-full bg-accent" />
              <span className="-mr-[0.16em]">Findings</span>
              <span aria-hidden="true" className="h-[2px] w-6 rounded-full bg-accent" />
            </h1>

            <p className="
              relative
              mt-2
              text-muted
              text-[10px] sm:text-xs
              text-center
              tracking-[0.15em]
            ">
              SECURITY RESEARCH & VULNERABILITY DISCLOSURES
            </p>
          </div>
        </div>

        {/* FILTER, SEARCH AND COUNT */}

        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end">

          {/* FILTER */}

          <div className="flex items-end justify-between gap-4 sm:block">
            <SeverityFilter
              value={severityFilter}
              counts={severityCounts}
              onChange={(value) => {
                setSeverityFilter(value)
                setVisibleCount(10)
              }}
            />

            {/* MOBILE RESULT COUNT */}

            <div className="sm:hidden pb-0.5 text-right">
              <span className="block text-[10px] uppercase tracking-wider text-muted">
                Entries
              </span>
              <span className="text-xs font-semibold tabular-nums text-foreground">
                {visibleFindings.length}
                <span className="mx-1 text-muted">/</span>
                {filteredFindings.length}
              </span>
            </div>
          </div>

          {/* SEARCH */}

          <div className="w-full sm:w-64">
            <label
              htmlFor={searchId}
              className="
                mb-2 block
                text-[10px] sm:text-xs
                font-semibold
                uppercase
                tracking-[0.12em]
                text-muted
              "
            >
              Search
            </label>

            <div className="relative">
              <MagnifyingGlassIcon
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute left-3 top-1/2
                  h-4 w-4
                  -translate-y-1/2
                  text-muted
                "
              />

              <input
                id={searchId}
                type="search"
                value={query}
                onChange={(event) => updateQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Escape" && query) {
                    event.preventDefault()
                    updateQuery("")
                  }
                }}
                placeholder="Title, protocol or platform"
                autoComplete="off"
                spellCheck={false}
                className="
                  h-10 sm:h-11
                  w-full
                  appearance-none
                  rounded-lg
                  border border-surface-border
                  bg-surface
                  pl-9 pr-9
                  text-base sm:text-sm
                  font-medium
                  text-foreground
                  placeholder:font-normal
                  placeholder:text-xs sm:placeholder:text-sm
                  placeholder:text-muted/70
                  shadow-sm shadow-black/10
                  transition-all duration-200
                  hover:border-accent/40
                  hover:bg-surface-card
                  focus:border-accent/70
                  focus:bg-surface-card
                  focus:ring-2
                  focus:ring-accent/15
                  focus:outline-none!
                  [&::-webkit-search-cancel-button]:hidden
                "
              />

              {query && (
                <button
                  type="button"
                  onClick={() => updateQuery("")}
                  aria-label="Clear search"
                  className="
                    absolute right-2 top-1/2
                    flex h-6 w-6
                    -translate-y-1/2
                    items-center justify-center
                    rounded-md
                    text-muted
                    transition-colors duration-200
                    hover:bg-white/5
                    hover:text-accent
                  "
                >
                  <XMarkIcon className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* DESKTOP RESULT COUNT */}

          <div className="
            hidden sm:flex
            sm:ml-auto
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
                    <p className="mb-1.5 text-[10px] uppercase tracking-[0.15em] text-muted">
                      Platform
                    </p>

                    <p className="truncate text-xs font-medium text-foreground/90">
                      {f.platform || "-"}
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="mb-1.5 text-[10px] uppercase tracking-[0.15em] text-muted">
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
                      Private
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
                      Private
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* DESKTOP FINDINGS TABLE (hidden when there are no results) */}

        {visibleFindings.length > 0 && (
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
                        <span className="text-muted/50">Private</span>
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
                          View Report <span className="text-xs opacity-70">↗</span>
                        </a>
                      ) : (
                        <span className="text-muted/50">Private</span>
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
        )}

        {/* EMPTY STATE */}

        {visibleFindings.length === 0 && (
          <div className="
            rounded-xl
            border border-surface-border
            bg-surface/60
            px-5 py-16
            text-center
          ">
            <MagnifyingGlassIcon
              aria-hidden="true"
              className="mx-auto mb-3 h-7 w-7 text-muted/60"
            />

            <h3 className="mb-1 text-sm font-semibold text-foreground">
              No findings found
            </h3>

            <p className="text-xs text-muted">
              {normalizedQuery
                ? "Try a different search or severity filter."
                : "Try selecting another severity filter."}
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
                Show Less
              </button>
            )}
          </div>
        )}
      </div>
    </main>
  )
}
