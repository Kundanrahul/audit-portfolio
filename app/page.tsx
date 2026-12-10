import Link from "next/link"
import Image from "next/image"
import { client } from "@/sanity/lib/client"
import Signature from "./assets/signature.png"
import BlockchainAnimation, {
  ProtocolScroller,
} from "./components/BlockchainAnimation"

import {
  StarIcon,
  LockClosedIcon,
} from "@heroicons/react/24/solid"

import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  InformationCircleIcon,
} from "@heroicons/react/24/outline"

import {
  findingsQuery,
  protocolShowcaseQuery,
  midHeadingQuery,
  metricsQuery,
} from "@/sanity/lib/queries"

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

// The notice already shows an info icon, so drop an "ⓘ :" prefix typed
// in Sanity and capitalise the first letter.
function formatNotice(content?: string) {
  if (!content) return ""

  const text = content
    .replace(/^\s*(?:\u24D8|\u2139\uFE0F?|\(i\))\s*:?\s*/u, "")
    .trim()

  return text.charAt(0).toUpperCase() + text.slice(1)
}

export default async function Home() {
  const findings = await client.fetch(
    findingsQuery,
    {},
    { next: { revalidate: 60 } }
  )

  const previewFindings = (findings ?? []).slice(0, 5)

  const protocols = await client.fetch(
    protocolShowcaseQuery,
    {},
    { next: { revalidate: 60 } }
  )

  const midHeading = await client.fetch(
    midHeadingQuery,
    {},
    { next: { revalidate: 60 } }
  )

  const metrics = await client.fetch(
    metricsQuery,
    {},
    { next: { revalidate: 60 } }
  )

  const notice = formatNotice(midHeading?.content)

  return (
    <main className="
      mx-auto
      min-h-screen
      w-full
      max-w-6xl
      px-4 sm:px-6
      pt-16 pb-10 sm:py-14 lg:py-16
      animate-fadeIn
    ">

      {/* HERO */}

      <section className="
        grid
        grid-cols-1
        items-center
        gap-8 sm:gap-10
        lg:grid-cols-[1fr_36rem]
        lg:gap-12
      ">

        {/* SIGNATURE */}

        <div className="
          flex
          items-center
          justify-center
          lg:justify-start
        ">
          <div className="
            w-[62%]
            max-w-[310px]
            sm:w-[48%]
            lg:w-[85%]
            animate-float
          ">
            <Image
              src={Signature}
              alt="Signature of rox_k"
              priority
              className="
                mx-auto
                h-auto w-full
                drop-shadow-[0_4px_25px_rgba(0,0,0,0.4)]
                transition-transform duration-500
                hover:scale-[1.03]
              "
            />
          </div>
        </div>

        {/* HERO CONTENT */}

        <div className="
          flex
          flex-col
          items-center
          text-center
          lg:items-start
          lg:text-left
        ">

          <div className="
            mb-5
            inline-flex items-center gap-2
            rounded-full
            border border-accent/20
            bg-accent/[0.07]
            px-3 py-1.5
          ">
            <span className="
              h-1.5 w-1.5
              rounded-full
              bg-accent
              shadow-[0_0_8px_rgba(85,185,213,0.5)]
            " />

            <span className="
              text-[10px]
              font-semibold
              uppercase
              tracking-[0.17em]
              text-accent
            ">
              Breaking DeFi before attackers do
            </span>
          </div>

          <div className="
            flex
            items-center
            justify-center
            gap-2 sm:gap-3
            lg:justify-start
          ">
<h1 className="
  font-hacker
  text-3xl sm:text-4xl lg:text-5xl
  font-bold
  tracking-wide
  text-foreground
">
  I'm <span className="font-hacker text-accent">rox</span>
</h1>
            
            <div className="h-11 w-11 sm:h-14 sm:w-14 shrink-0">
              <BlockchainAnimation />
            </div>
          </div>

          <h2 className="
            mt-3
            text-sm sm:text-base lg:text-lg
            font-medium
            tracking-wide
            text-muted
          ">
            Web3 Security Researcher
          </h2>

          <p className="
            mt-5
            max-w-xl
            text-sm sm:text-base
            leading-7
            text-foreground/75
          ">
            Transparent, reproducible, and impact-driven smart contract
            audits. Explore security findings, detailed reports, and
            contest results.
          </p>

          {/* ACTION BUTTONS */}

          <div className="
            mt-7
            flex
            w-full
            flex-wrap
            justify-center
            gap-3
            lg:justify-start
          ">

            <Link
              href="/findings"
              className="
                inline-flex
                min-h-12
                items-center
                justify-center
                gap-2
                rounded-xl
                bg-accent
                px-5 sm:px-6
                py-3
                text-xs sm:text-sm
                font-bold
                text-[#101113]
                transition-all duration-300
                hover:bg-accent-hover
                hover:-translate-y-0.5
                hover:shadow-lg
                hover:shadow-accent/10
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-accent
                focus-visible:ring-offset-2
                focus-visible:ring-offset-background
              "
            >
              View Audit Findings
              <ArrowRightIcon className="h-4 w-4" />
            </Link>

            <Link
              href="/contests"
              className="
                inline-flex
                min-h-12
                items-center
                justify-center
                gap-2
                rounded-xl
                border border-surface-border
                bg-surface
                px-5 sm:px-6
                py-3
                text-xs sm:text-sm
                font-semibold
                text-foreground
                transition-all duration-300
                hover:border-accent/50
                hover:bg-accent/[0.07]
                hover:text-accent
                hover:-translate-y-0.5
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-accent
              "
            >
              View Contests
              <ArrowUpRightIcon className="h-4 w-4" />
            </Link>

            <a
              href="mailto:rahulkundan60@gmail.com?subject=An%20Opportunity%20for%200xrox&body=Hey%200xrox,"
              className="
                inline-flex
                min-h-12
                items-center
                justify-center
                gap-2
                rounded-xl
                border border-accent/30
                bg-accent/[0.05]
                px-5 sm:px-6
                py-3
                text-xs sm:text-sm
                font-semibold
                text-accent
                transition-all duration-300
                hover:border-accent/60
                hover:bg-accent/10
                hover:-translate-y-0.5
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-accent
              "
            >
              Reach Out
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>

          </div>
        </div>
      </section>

      {/* METRICS */}

      {metrics && (
        <section className="
          mt-12 sm:mt-16
          grid
          grid-cols-2
          gap-3 sm:gap-5
          max-w-xl
          mx-auto lg:mx-0
        ">

          {/* CONTESTS */}

          <div className="
            flex items-center gap-2.5 sm:gap-4
            max-[359px]:flex-col max-[359px]:items-start
            rounded-xl
            border border-surface-border
            bg-surface/70
            px-3.5 py-4 sm:px-5
            transition-all duration-300
            hover:border-accent/30
            hover:bg-surface-card
          ">
            <div className="
              flex h-9 w-9 sm:h-10 sm:w-10 shrink-0
              items-center justify-center
              rounded-lg
              bg-accent/10
              text-accent
            ">
              <StarIcon className="h-5 w-5" />
            </div>

            <div className="min-w-0">
              <p className="
                text-xl sm:text-2xl
                font-bold
                tabular-nums
                text-foreground
              ">
                {metrics.contestsValue}
              </p>

              <p className="mt-0.5 text-[10px] sm:text-xs text-muted">
                Contests
              </p>
            </div>
          </div>

          {/* TVL */}

          <div className="
            flex items-center gap-2.5 sm:gap-4
            max-[359px]:flex-col max-[359px]:items-start
            rounded-xl
            border border-surface-border
            bg-surface/70
            px-3.5 py-4 sm:px-5
            transition-all duration-300
            hover:border-accent/30
            hover:bg-surface-card
          ">
            <div className="
              flex h-9 w-9 sm:h-10 sm:w-10 shrink-0
              items-center justify-center
              rounded-lg
              bg-accent/10
              text-accent
            ">
              <LockClosedIcon className="h-5 w-5" />
            </div>

            <div className="min-w-0">
              <p className="
                text-xl sm:text-2xl
                font-bold
                tabular-nums
                text-foreground
              ">
                {metrics.tvlValue}
              </p>

              <p className="mt-0.5 text-[10px] sm:text-xs text-muted">
                TVL Secured
              </p>
            </div>
          </div>

        </section>
      )}

      {/* FEATURE HIGHLIGHTS */}

      <section className="
        mt-14 sm:mt-20
        grid
        grid-cols-1
        gap-4 sm:gap-5
        sm:grid-cols-2
        lg:grid-cols-3
      ">

        <div className="
          group
          rounded-xl
          border border-surface-border
          bg-surface/60
          p-5 sm:p-6
          transition-all duration-300
          hover:-translate-y-1
          hover:border-accent/30
          hover:bg-surface-card
        ">
          <div className="
            mb-4 h-1 w-8
            rounded-full
            bg-accent/70
            transition-all duration-300
            group-hover:w-12
          " />

          <h3 className="
            mb-2
            text-sm sm:text-base
            font-semibold
            text-foreground
            group-hover:text-accent
            transition-colors
          ">
            Detailed Reports
          </h3>

          <p className="text-xs sm:text-sm leading-relaxed text-muted">
            Findings include clear summaries, root causes, and reproducible
            test cases.
          </p>
        </div>

        <div className="
          group
          rounded-xl
          border border-surface-border
          bg-surface/60
          p-5 sm:p-6
          transition-all duration-300
          hover:-translate-y-1
          hover:border-accent/30
          hover:bg-surface-card
        ">
          <div className="
            mb-4 h-1 w-8
            rounded-full
            bg-accent/70
            transition-all duration-300
            group-hover:w-12
          " />

          <h3 className="
            mb-2
            text-sm sm:text-base
            font-semibold
            text-foreground
            group-hover:text-accent
            transition-colors
          ">
            Contest-proven
          </h3>

          <p className="text-xs sm:text-sm leading-relaxed text-muted">
            Accepted issues from Code4rena, Sherlock contests and more.
          </p>
        </div>

        <div className="
          group
          rounded-xl
          border border-surface-border
          bg-surface/60
          p-5 sm:p-6
          transition-all duration-300
          hover:-translate-y-1
          hover:border-accent/30
          hover:bg-surface-card
          sm:col-span-2
          lg:col-span-1
        ">
          <div className="
            mb-4 h-1 w-8
            rounded-full
            bg-accent/70
            transition-all duration-300
            group-hover:w-12
          " />

          <h3 className="
            mb-2
            text-sm sm:text-base
            font-semibold
            text-foreground
            group-hover:text-accent
            transition-colors
          ">
            Audit-ready
          </h3>

          <p className="text-xs sm:text-sm leading-relaxed text-muted">
            Clear severity, impact, and remediation paths.
          </p>
        </div>

      </section>

      {/* PROTOCOL SHOWCASE */}

      <section className="mt-16 sm:mt-20">

        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 className="
            flex items-center gap-2.5 sm:gap-3
            text-xs sm:text-sm lg:text-base
            font-semibold
            uppercase
            tracking-[0.16em]
            text-accent
          ">
            <span
              aria-hidden="true"
              className="h-[2px] w-5 sm:w-6 rounded-full bg-accent"
            />
            Protocols Secured
          </h2>
        </div>

        <div className="
          relative
          w-full
          overflow-hidden
          rounded-xl
          border border-surface-border
          bg-surface/40
          py-6 sm:py-8
        ">

          {/* GRADIENT FADES */}

          <div className="
            pointer-events-none
            absolute left-0 top-0
            z-10 h-full
            w-8 sm:w-16
            bg-linear-to-r
            from-[#16191D]
            to-transparent
          " />

          <div className="
            pointer-events-none
            absolute right-0 top-0
            z-10 h-full
            w-8 sm:w-16
            bg-linear-to-l
            from-[#16191D]
            to-transparent
          " />

          <ProtocolScroller protocols={protocols ?? []} />

        </div>
      </section>

           {/* MID HEADING — NOTICE (box fits its text) */}

      {notice && (
        <section className="mt-16 sm:mt-20 flex justify-center">
          <div
            role="note"
            className="
              relative
              inline-flex max-w-2xl
              items-center gap-3 sm:gap-3.5
              overflow-hidden
              rounded-xl
              border border-accent/15
              bg-accent/[0.04]
              py-4 pl-5 pr-5 sm:pr-6
            "
          >
            <span
              aria-hidden="true"
              className="
                absolute inset-y-0 left-0
                w-[3px]
                bg-linear-to-b
                from-accent/80
                to-accent/20
              "
            />

            <span className="
              flex h-6 w-6 sm:h-8 sm:w-8 shrink-0
              items-center justify-center
              rounded-md sm:rounded-lg
              border border-accent/20
              bg-accent/10
              text-accent
            ">
              <InformationCircleIcon className="h-3.5 w-3.5 sm:h-[18px] sm:w-[18px]" />
            </span>

            {/* Label above the text on phones, on one line from tablet up */}
            <div className="
              min-w-0
              flex flex-col sm:flex-row sm:items-center
              gap-0.5 sm:gap-3
            ">
              <p className="
                shrink-0
                text-[10px] sm:text-[11px]
                font-semibold
                uppercase
                tracking-[0.16em]
                text-accent
              ">
                Notice
              </p>

              <span
                aria-hidden="true"
                className="hidden h-4 w-px shrink-0 bg-accent/25 sm:block"
              />

              <p className="
                text-[13px] sm:text-sm
                font-medium
                leading-5 sm:leading-6
                tracking-[-0.006em]
                text-foreground/90
              ">
                {notice}
              </p>
            </div>
          </div>
        </section>
      )}
      {/* LATEST FINDINGS */}

      <section className="mt-16 sm:mt-20">

        <div className="
          mb-6
          flex flex-wrap
          items-end justify-between
          gap-4
        ">
          <h2 className="
            flex items-center gap-2.5 sm:gap-3
            text-xs sm:text-sm lg:text-base
            font-semibold
            uppercase
            tracking-[0.16em]
            text-accent
          ">
            <span
              aria-hidden="true"
              className="h-[2px] w-5 sm:w-6 rounded-full bg-accent"
            />
            Latest Findings
          </h2>
        </div>

        {previewFindings.length > 0 ? (
          <div className="
            md:overflow-hidden
            md:rounded-xl
            md:border md:border-surface-border
            md:bg-surface/60
            md:shadow-[0_8px_24px_rgba(0,0,0,0.12)]
          ">

            {/* MOBILE FINDING CARDS — one card each, with space between */}

            <div className="flex flex-col gap-3 md:hidden">

              {previewFindings.map((f: any) => (
                <article
                  key={f._id}
                  className="
                    space-y-3
                    rounded-xl
                    border border-surface-border
                    bg-surface/60
                    p-4
                  "
                >

                  <div className="
                    flex flex-wrap
                    items-center justify-between
                    gap-2
                  ">
                    <span className={`
                      inline-flex items-center
                      rounded-md border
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

                  <h3 className="
                    text-sm
                    font-semibold
                    leading-relaxed
                    text-foreground
                  ">
                    {f.title}
                  </h3>

                  <div className="
                    grid grid-cols-2
                    gap-3
                    rounded-lg
                    border border-surface-border
                    bg-background/40
                    p-3
                  ">

                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-wider text-muted">
                        Platform
                      </p>
                      <p className="mt-1 truncate text-xs text-foreground/80">
                        {f.platform || "-"}
                      </p>
                    </div>

                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-wider text-muted">
                        Protocol
                      </p>
                      <p className="mt-1 truncate text-xs text-foreground/80">
                        {f.protocol || "-"}
                      </p>
                    </div>

                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">

                    {f.contestLink ? (
                      <a
                        href={f.contestLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          -my-3 py-3
                          text-xs font-medium
                          text-muted
                          hover:text-accent
                          transition-colors
                        "
                      >
                        Contest ↗
                      </a>
                    ) : (
                      <span className="text-xs text-muted">
                        Private
                      </span>
                    )}

                    {f.pocLink ? (
                      <a
                        href={f.pocLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          -my-3 py-3
                          inline-flex items-center gap-1.5
                          text-xs font-semibold
                          text-accent
                          hover:text-accent-hover
                          transition-colors
                        "
                      >
                        View Report
                        <ArrowUpRightIcon className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="text-xs text-muted">
                        Private
                      </span>
                    )}

                  </div>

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
                  bg-surface-card/80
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

                  {previewFindings.map((f: any) => (
                    <tr
                      key={f._id}
                      className="
                        transition-colors duration-200
                        hover:bg-accent/[0.035]
                      "
                    >

                      <td className="px-5 py-4 whitespace-nowrap">
                        <span className={`
                          inline-flex items-center
                          rounded-md border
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

                      <td className="px-5 py-4 whitespace-nowrap text-muted">
                        {f.platform || "-"}
                      </td>

                      <td className="px-5 py-4 whitespace-nowrap text-muted">
                        {f.protocol || "-"}
                      </td>

                      <td className="px-5 py-4 whitespace-nowrap">
                        {f.contestLink ? (
                          <a
                            href={f.contestLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                              font-medium
                              text-muted
                              transition-colors
                              hover:text-accent
                              hover:underline
                            "
                          >
                            Contest ↗
                          </a>
                        ) : (
                          <span className="text-muted">
                            Private
                          </span>
                        )}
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
                          <span className="text-muted">Private</span>
                        )}
                      </td>

                      <td className="px-5 py-4 whitespace-nowrap text-muted">
                        {formatDate(f.date)}
                      </td>

                    </tr>
                  ))}

                </tbody>
              </table>

            </div>
          </div>
        ) : (
          <div className="
            rounded-xl
            border border-surface-border
            bg-surface/60
            px-5 py-12
            text-center
          ">
            <p className="text-sm text-muted">
              No findings are available yet.
            </p>
          </div>
        )}

        {/* VIEW MORE */}

        {findings.length > 5 && (
          <div className="mt-7 flex justify-center">
            <Link
              href="/findings"
              className="
                inline-flex items-center gap-2
                rounded-xl
                border border-surface-border
                bg-surface
                px-5 py-3
                text-xs sm:text-sm
                font-semibold
                text-foreground
                transition-all duration-300
                hover:border-accent/40
                hover:bg-accent/[0.07]
                hover:text-accent
              "
            >
              Explore All Findings
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        )}

      </section>

    </main>
  )
}
