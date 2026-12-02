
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

        {initialContests.map((contest: any, index: number) => {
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

                <span className="
                  text-[10px]
                  font-semibold
                  tracking-[0.16em]
                  text-muted
                ">
                  CONTEST {String(index + 1).padStart(2, "0")}
                </span>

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

                <div className="mb-3 flex items-center justify-between">

                  <h3 className="
                    text-[10px]
                    font-semibold
                    uppercase
                    tracking-[0.16em]
                    text-muted
                  ">
                    Protocols
                  </h3>

                  <span className="text-xs tabular-nums text-muted">
                    {protocols.length}
                  </span>

                </div>

                {protocols.length > 0 ? (
                  <div className="space-y-3">

                    {protocols.slice(0, 3).map((protocol: any) => (
                      <div
                        key={protocol._key}
                        className="flex items-center justify-between gap-3"
                      >

                        <span className="
                          min-w-0
                          truncate
                          text-sm
                          text-foreground/85
                        ">
                          {protocol.protocolName}
                        </span>

                        <span className="
                          shrink-0
                          rounded-md
                          border border-surface-border
                          bg-background/60
                          px-2 py-1
                          text-[10px]
                          tabular-nums
                          text-muted
                        ">
                          {protocol.findings?.length || 0} findings
                        </span>

                      </div>
                    ))}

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

                  <p className="
                    mt-1
                    text-lg
                    font-semibold
                    tabular-nums
                    text-accent
                  ">
                    {totalFindings}
                  </p>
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
