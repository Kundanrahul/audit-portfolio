import { client } from "@/sanity/lib/client"
import { contestsWithFindingsQuery } from "@/sanity/lib/queries"
import ContestsList from "./ContestsList"

export default async function ContestsPage() {
  const contests = await client.fetch(
    contestsWithFindingsQuery,
    {},
    { next: { revalidate: 60 } }
  )

  return (
    <main className="
      mx-auto
      min-h-[calc(100vh-8rem)]
      w-full
      max-w-6xl
      px-4 sm:px-6
      py-12 sm:py-16 lg:py-20
      animate-fadeIn
    ">

      {/* PAGE HEADER — BOXED DESIGN */}

      <section className="mb-10 sm:mb-12">

        <div className="flex justify-center">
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
              <span className="-mr-[0.16em]">Contests</span>
              <span aria-hidden="true" className="h-[2px] w-6 rounded-full bg-accent" />
            </h1>

            <p className="
              relative
              mt-2
              text-muted
              text-[9px] sm:text-xs
              text-center
              tracking-[0.15em]
            ">
              SECURITY CONTESTS & AUDIT RESEARCH
            </p>
          </div>
        </div>

      </section>

      {/* CONTEST LIST */}

      <ContestsList initialContests={contests} />

    </main>
  )
}
