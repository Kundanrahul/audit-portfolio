
"use client"

import Link from "next/link"
import { ArrowUpRightIcon, ShieldCheckIcon } from "@heroicons/react/24/outline"

export default function ContestsList({
  initialContests,
}: {
  initialContests: any[]
}) {
  if (!initialContests?.length) {
    return (
      <div className="
        rounded-2xl
        border border-surface-border
        bg-surface/60
        px-6 py-16
        text-center
      ">
        <ShieldCheckIcon className="mx-auto mb-4 h-9 w-9 text-muted" />

        <h2 className="text-lg font-semibold text-foreground">
          No contests available
        </h2>

        <p className="mt-2 text-sm text-muted">
          Contest records will appear here when available.
        </p>
      </div>
    )
  }

  return (
    <div className="w-full">

      {/* CONTEST GRID */}

      <div className="
        grid
        grid-cols-1
        gap-5
        sm:grid-cols-2
        lg:grid-cols-3
        xl:grid-cols-3
      ">

        {initialContests.map((contest: any) => {
          const protocols = contest.protocols ?? []

          const totalFindings = protocols.reduce(
            (total: number, protocol: any) =>
              total + (protocol.findings?.length || 0),
            0
          )

          return (
            <Link
              key={contest._id}
              href={`/contests/${contest._id}`}
              className="
                group
                relative
                flex h-full flex-col
                overflow-hidden
                rounded-2xl
                border border-surface-border
                bg-surface/75
                p-5 sm:p-6
                shadow-[0_8px_24px_rgba(0,0,0,0.12)]
                transition-all duration-300
                hover:-translate-y-1
                hover:border-accent/40
                hover:bg-surface-card
                hover:shadow-[0_14px_35px_rgba(0,0,0,0.25)]
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-accent
              "
            >

              {/* SUBTLE TOP ACCENT */}

              <div className="
                absolute left-0 top-0
                h-[2px] w-full
                origin-left scale-x-0
                bg-accent
                transition-transform duration-300
                group-hover:scale-x-100
              " />

              {/* CARD HEADER */}

              <div className="flex items-start justify-between gap-4">

                <div className="
                  flex h-10 w-10 shrink-0
                  items-center justify-center
                  rounded-xl
                  border border-accent/20
                  bg-accent/10
                  text-accent
                  transition-all duration-300
                  group-hover:border-accent/40
                  group-hover:bg-accent/15
                ">
                  <ShieldCheckIcon className="h-5 w-5" />
                </div>

              </div>

              {/* CONTEST NAME */}

              <div className="mt-5">

                <h2 className="
                  text-lg sm:text-xl
                  font-semibold
                  leading-snug
                  tracking-wide
                  text-foreground
                  transition-colors duration-300
                  group-hover:text-accent
                ">
                  {contest.name}
                </h2>

                <p className="mt-2 text-xs text-muted">
                  Security contest
                </p>

              </div>

              {/* DIVIDER */}

              <div className="my-5 h-px w-full bg-surface-border" />

              {/* PROTOCOLS */}

              <div className="flex-1">

                <h3 className="
                  mb-3
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-[0.16em]
                  text-muted
                ">
                  Contest Rank
                </h3>

                {protocols.length > 0 ? (
                  <div className="space-y-3">

                    {protocols.slice(0, 3).map((protocol: any) => {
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
                        <div
                          key={protocol._key}
                          className="flex items-center justify-between gap-3"
                        >

                       
<span className="
  inline-flex
  min-w-[38px] h-8
  items-center justify-center
  rounded-lg
  border border-accent/25
  bg-accent/[0.07]
  px-2.5
  font-hacker
  text-sm sm:text-base
  font-bold
  leading-none
  tracking-tight
  tabular-nums
  text-accent
  shadow-[0_0_12px_rgba(85,185,213,0.05)]
">
  {protocol.protocolName}
</span>


                          <div className="flex shrink-0 items-center gap-1.5">
                            {severityCounts.high > 0 && (
                              <span className="
                                rounded-md
                                border border-rose-500/25
                                bg-rose-500/10
                                px-2 py-1
                                text-[10px]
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
                                text-[10px]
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
                                text-[10px]
                                font-semibold
                                tabular-nums
                                text-emerald-400
                              ">
                                {severityCounts.low}L
                              </span>
                            )}
                          </div>

                        </div>
                      )
                    })}

                    {protocols.length > 3 && (
                      <p className="pt-1 text-xs text-muted">
                        +{protocols.length - 3} more protocols
                      </p>
                    )}

                  </div>
                ) : (
                  <p className="text-sm text-muted">
                    No protocols listed.
                  </p>
                )}

              </div>

              {/* CARD FOOTER */}

              <div className="
                mt-6 pt-4
                flex items-center justify-between
                border-t border-surface-border
              ">

             
<div>
  <p className="text-[10px] uppercase tracking-wider text-muted">
    Total findings
  </p>

  <div className="mt-2 flex justify-center">
    <p className="
      flex h-8 min-w-[38px]
      items-center justify-center
      rounded-lg
      border border-amber-500/25
      bg-amber-500/[0.08]
      px-2.5
      font-hacker
      text-sm sm:text-base
      font-bold
      leading-none
      tracking-tight
      tabular-nums
      text-amber-400
      shadow-[0_0_12px_rgba(251,191,36,0.05)]
    ">
      {totalFindings}
    </p>
  </div>
</div>
   
           
                <span className="
                  inline-flex items-center gap-2
                  text-xs font-semibold
                  text-muted
                  transition-all duration-300
                  group-hover:gap-3
                  group-hover:text-accent
                ">
                  Explore contest
                  <ArrowUpRightIcon className="h-4 w-4" />
                </span>

              </div>

            </Link>
          )
        })}

      </div>
    </div>
  )
}
