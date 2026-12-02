import { client } from "@/sanity/lib/client"
import { findingsQuery } from "@/sanity/lib/queries"
import FindingsList from "./FindingsList"

export default async function FindingsPage() {
  const findings = await client.fetch(
    findingsQuery,
    {},
    { next: { revalidate: 60 } }
  )

  return (
    <main className="min-h-screen bg-background text-foreground">
      <FindingsList findings={findings} />
    </main>
  )
}



