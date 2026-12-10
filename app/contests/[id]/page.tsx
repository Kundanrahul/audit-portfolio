
import { notFound } from "next/navigation"
import { client } from "@/sanity/lib/client"
import { contestByIdQuery } from "@/sanity/lib/queries"

function getSeverityStyle(severity?: string) {
  switch (severity?.toLowerCase()) {
    case "critical":
      return "border-red-500/25 bg-red-500/10 text-red-400"

    case "high":
      return "border-rose-500/25 bg-rose-500/10 text-rose-400"

    case "medium":
      return "border-amber-500/25 bg-amber-500/10 text-amber-400"

    case "low":
      return "border-emerald-500/25 bg-emerald-500/10 text-emerald-400"

    case "info":
    case "informational":
      return "border-slate-500/25 bg-slate-500/10 text-slate-400"

    default:
      return "border-surface-border bg-surface text-muted"
  }
}

function formatDate(date?: string) {
  if (!date) return "-"

  const parsedDate = new Date(date)

  if (Number.isNaN(parsedDate.getTime())) return "-"

  return parsedDate.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
}

export default async function ContestDetail({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  let contest: any

  try {
    contest = await client.fetch(contestByIdQuery, { id })
  } catch {
    notFound()
  }

  if (!contest) {
    notFound()
  }

  const protocols = contest.protocols ?? []

  const totalFindings = protocols.reduce(
    (total: number, protocol: any) =>
      total + (protocol.findings?.length || 0),
    0
  )

  return (
    <main className="
      mx-auto
      min-h-screen
      w-full
      max-w-6xl
      px-4 sm:px-6
      py-10 sm:py-14 lg:py-16
      animate-fadeIn
    ">

      {/* CONTEST HEADER */}

      <section className="
        relative
        overflow-hidden
        rounded-2xl
        border border-surface-border
        bg-surface/70
        px-5 py-7 sm:px-8 sm:py-9
        shadow-[0_12px_35px_rgba(0,0,0,0.15)]
      ">

        <div className="
          pointer-events-none
          absolute -right-20 -top-24
          h-64 w-64
          rounded-full
          bg-accent/[0.06]
          blur-3xl
        " />

        <div className="relative">

          <div className="flex flex-wrap items-center justify-center gap-2 mb-4">

            <span className="
              rounded-full
              border border-accent/25
              bg-accent/10
              px-3 py-1
              text-[10px]
              font-semibold
              uppercase
              tracking-[0.16em]
              text-accent
            ">
              Security Contest
            </span>

          </div>

          <h1 className="
            text-center
            text-2xl sm:text-3xl lg:text-4xl
            font-bold
            leading-tight
            tracking-wide
            text-foreground
            break-words
          ">
            {contest.name}
          </h1>

          <div className="
            mx-auto mt-5
            h-[2px] w-12
            rounded-full
            bg-accent
          " />

          {/* CONTEST DETAILS */}

          <div className="
            mt-6
            flex flex-wrap
            items-center
            justify-center
            gap-x-8 gap-y-4
          ">

            {/* PLATFORM */}

            <div className="text-center">
              <p className="
                text-[10px]
                uppercase
                tracking-[0.15em]
                text-muted
              ">
                Platform
              </p>

              <p className="mt-1 text-sm font-medium text-foreground">
                {contest.platform || "-"}
              </p>
            </div>

            <div className="hidden sm:block h-8 w-px bg-surface-border" />

            {/* CONTEST DATE */}

            <div className="text-center">
              <p className="
                text-[10px]
                uppercase
                tracking-[0.15em]
                text-muted
              ">
                Date
              </p>

              <p className="mt-1 text-sm font-medium text-foreground">
                {formatDate(contest.date)}
              </p>
            </div>

            <div className="hidden sm:block h-8 w-px bg-surface-border" />

            {/* TOTAL FINDINGS */}

            <div className="text-center">
              <p className="
                text-[10px]
                uppercase
                tracking-[0.15em]
                text-muted
              ">
                Total findings
              </p>

              <div className="mt-2 flex justify-center">
                <p className="
                  flex h-6 w-fit min-w-[34px]
                  items-center justify-center
                  rounded-md
                  border border-violet-400/25
                  bg-violet-400/[0.08]
                  px-2
                  font-hacker
                  text-xs
                  font-bold
                  leading-none
                  tracking-tight
                  tabular-nums
                  text-violet-300
                  shadow-[0_0_12px_rgba(167,139,250,0.05)]
                ">
                  {totalFindings}
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* PROTOCOL SECTIONS */}

      <section className="mt-10 sm:mt-14">

        <div className="mb-6 flex items-center justify-between gap-4">

          <div className="space-y-3">

            <h2 className="
              font-hacker
              text-lg sm:text-xl lg:text-2xl
              font-semibold
              tracking-normal
              text-accent
            ">
              AUDIT FINDINGS
            </h2>

            <p className="
              text-[10px] sm:text-xs
              leading-relaxed
              tracking-[0.12em]
              uppercase
              text-muted
            ">
              Reported vulnerabilities
            </p>

          </div>

        </div>

        {protocols.length > 0 ? (
          <div className="space-y-8">

            {protocols.map((protocol: any) => {
              const findings = protocol.findings ?? []

              const severityCounts = {
                high: findings.filter(
                  (f: any) => f.severity?.toLowerCase() === "high"
                ).length,

                medium: findings.filter(
                  (f: any) => f.severity?.toLowerCase() === "medium"
                ).length,

                low: findings.filter(
                  (f: any) => f.severity?.toLowerCase() === "low"
                ).length,
              }

              return (
                <section
                  key={protocol._key}
                  className="
                    overflow-hidden
                    rounded-2xl
                    border border-surface-border
                    bg-surface/60
                    shadow-[0_8px_24px_rgba(0,0,0,0.12)]
                  "
                >

                  {/* PROTOCOL HEADER */}

                  <div className="
                    flex flex-wrap
                    items-center justify-between
                    gap-3
                    border-b border-surface-border
                    bg-surface-card/70
                    px-4 py-4 sm:px-6
                  ">

                    {/* CONTEST RANK */}

                    <div className="min-w-0 flex flex-col items-center text-center">

                      <p className="
                        mb-1
                        text-[9px]
                        font-semibold
                        uppercase
                        tracking-[0.17em]
                        text-muted
                      ">
                        Contest Rank
                      </p>

                      <span className="
                        inline-flex
                        h-6 min-w-[34px]
                        items-center justify-center
                        rounded-md
                        border border-accent/25
                        bg-accent/[0.07]
                        px-2
                        font-hacker
                        text-xs
                        font-bold
                        leading-none
                        tracking-tight
                        tabular-nums
                        text-accent
                        shadow-[0_0_12px_rgba(85,185,213,0.05)]
                      ">
                        {protocol.protocolName}
                      </span>

                    </div>

                    {/* SEVERITY COUNTS */}

                    <div className="flex shrink-0 items-center gap-2">

                      {severityCounts.high > 0 && (
                        <span className="
                          rounded-md
                          border border-rose-500/25
                          bg-rose-500/10
                          px-2 py-1
                          text-xs
                          font-semibold
                          tabular-nums
                          text-rose-400
                        ">
                          {severityCounts.high}H
                        </span>
                      )}

                      {severityCounts.medium > 0 && (
                        <span className="
                          rounded-md
                          border border-amber-500/25
                          bg-amber-500/10
                          px-2 py-1
                          text-xs
                          font-semibold
                          tabular-nums
                          text-amber-400
                        ">
                          {severityCounts.medium}M
                        </span>
                      )}

                      {severityCounts.low > 0 && (
                        <span className="
                          rounded-md
                          border border-emerald-500/25
                          bg-emerald-500/10
                          px-2 py-1
                          text-xs
                          font-semibold
                          tabular-nums
                          text-emerald-400
                        ">
                          {severityCounts.low}L
                        </span>
                      )}

                    </div>

                  </div>

                  {/* EMPTY STATE */}

                  {findings.length === 0 ? (
                    <div className="px-5 py-8 text-center">
                      <p className="text-sm text-muted">
                        No findings recorded for this protocol.
                      </p>
                    </div>
                  ) : (
                    <>

                      {/* MOBILE FINDING CARDS */}

                      <div className="divide-y divide-surface-border md:hidden">

                        {findings.map((f: any) => (
                          <article
                            key={f._key}
                            className="space-y-3 px-4 py-4"
                          >

                            <div className="flex flex-wrap items-center justify-between gap-2">

                              <span className={`
                                inline-flex items-center
                                rounded-md
                                border
                                px-2.5 py-1
                                text-[10px]
                                font-semibold
                                uppercase
                                tracking-wider
                                ${getSeverityStyle(f.severity)}
                              `}>
                                {f.severity || "Unspecified"}
                              </span>

                              <span className="text-[11px] text-muted">
                                {formatDate(f.date)}
                              </span>

                            </div>

                            <h4 className="
                              text-sm
                              font-semibold
                              leading-relaxed
                              text-foreground
                            ">
                              {f.title}
                            </h4>

                            <div className="
                              grid grid-cols-2
                              gap-3
                              rounded-lg
                              border border-surface-border
                              bg-background/40
                              p-3
                            ">

                              <div className="min-w-0">
                                <p className="text-[9px] uppercase tracking-wider text-muted">
                                  Platform
                                </p>

                                <p className="mt-1 truncate text-xs text-foreground/80">
                                  {f.platform || "-"}
                                </p>
                              </div>

                              <div className="min-w-0">
                                <p className="text-[9px] uppercase tracking-wider text-muted">
                                  Protocol
                                </p>

                                <p className="mt-1 truncate text-xs text-foreground/80">
                                  {f.protocol || "-"}
                                </p>
                              </div>

                              <div className="col-span-2 min-w-0">
                                <p className="text-[9px] uppercase tracking-wider text-muted">
                                  Contest
                                </p>

                                <p className="mt-1 truncate text-xs text-foreground/80">
                                  {f.contest || "-"}
                                </p>
                              </div>

                            </div>

                            {f.pocLink ? (
                              <a
                                href={f.pocLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                                  inline-flex items-center gap-2
                                  text-xs font-semibold
                                  text-accent
                                  transition-colors
                                  hover:text-accent-hover
                                "
                              >
                                View Report
                                <span aria-hidden="true">↗</span>
                              </a>
                            ) : (
                              <span className="text-xs text-muted">
                                Report unavailable
                              </span>
                            )}

                          </article>
                        ))}

                      </div>

                      {/* DESKTOP TABLE */}

                      <div className="hidden overflow-x-auto md:block">

                        <table className="
                          w-full min-w-[850px]
                          text-left text-sm
                        ">

                          <thead className="
                            bg-background/50
                            text-[10px]
                            uppercase
                            tracking-[0.12em]
                            text-muted
                          ">
                            <tr>
                              <th className="px-5 py-4 font-semibold">
                                Severity
                              </th>

                              <th className="px-5 py-4 font-semibold">
                                Issue
                              </th>

                              <th className="px-5 py-4 font-semibold">
                                Platform
                              </th>

                              <th className="px-5 py-4 font-semibold">
                                Protocol
                              </th>

                              <th className="px-5 py-4 font-semibold">
                                Contest
                              </th>

                              <th className="px-5 py-4 font-semibold">
                                Report
                              </th>

                              <th className="px-5 py-4 font-semibold">
                                Date
                              </th>
                            </tr>
                          </thead>

                          <tbody className="divide-y divide-surface-border">

                            {findings.map((f: any) => (
                              <tr
                                key={f._key}
                                className="
                                  transition-colors duration-200
                                  hover:bg-accent/[0.035]
                                "
                              >

                                <td className="px-5 py-4 whitespace-nowrap">
                                  <span className={`
                                    inline-flex items-center
                                    rounded-md
                                    border
                                    px-2.5 py-1
                                    text-[10px]
                                    font-semibold
                                    uppercase
                                    tracking-wider
                                    ${getSeverityStyle(f.severity)}
                                  `}>
                                    {f.severity || "Unspecified"}
                                  </span>
                                </td>

                                <td className="
                                  max-w-[280px]
                                  px-5 py-4
                                  font-medium
                                  leading-relaxed
                                  text-foreground
                                  whitespace-normal
                                ">
                                  {f.title}
                                </td>

                                <td className="px-5 py-4 text-muted whitespace-nowrap">
                                  {f.platform || "-"}
                                </td>

                                <td className="px-5 py-4 text-muted whitespace-nowrap">
                                  {f.protocol || "-"}
                                </td>

                                <td className="px-5 py-4 text-muted whitespace-nowrap">
                                  {f.contest || "-"}
                                </td>

                                <td className="px-5 py-4 whitespace-nowrap">
                                  {f.pocLink ? (
                                    <a
                                      href={f.pocLink}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="
                                        font-semibold
                                        text-accent
                                        transition-colors
                                        hover:text-accent-hover
                                        hover:underline
                                      "
                                    >
                                      View Report ↗
                                    </a>
                                  ) : (
                                    <span className="text-muted">-</span>
                                  )}
                                </td>

                                <td className="px-5 py-4 text-muted whitespace-nowrap">
                                  {formatDate(f.date)}
                                </td>

                              </tr>
                            ))}

                          </tbody>
                        </table>

                      </div>

                    </>
                  )}

                </section>
              )
            })}

          </div>
        ) : (
          <div className="
            rounded-2xl
            border border-surface-border
            bg-surface/60
            px-6 py-12
            text-center
          ">
            <p className="text-sm text-muted">
              No protocol findings are available for this contest.
            </p>
          </div>
        )}

      </section>

    </main>
  )
}
