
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

      {/* PAGE HEADER */}

      <section className="mb-10 sm:mb-12">

        <div className="flex flex-col items-center text-center">

          <span className="
            mb-3
            text-[10px] sm:text-xs
            font-semibold
            uppercase
            tracking-[0.24em]
            text-accent
          ">
            Security Research Archive
          </span>

          <h1 className="
            text-2xl sm:text-3xl lg:text-4xl
            font-bold
            tracking-wide
            text-foreground
          ">
            Contests
          </h1>

          <div className="
            mt-4
            h-[2px] w-12
            rounded-full
            bg-accent
          " />

          <p className="
            mt-5
            max-w-xl
            text-sm sm:text-base
            leading-relaxed
            text-muted
          ">
            Explore security contests, protocols reviewed, and reported
            vulnerabilities across different audit platforms.
          </p>

        </div>

      </section>

      {/* CONTEST LIST */}

      <ContestsList initialContests={contests} />

    </main>
  )
}
