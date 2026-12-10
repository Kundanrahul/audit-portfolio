import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import { join } from "node:path"

// Browser-tab icon, made from public/rox.png when the site builds.
// Avatar in a cyan ring, like the avatar in the navbar.

export const size = { width: 96, height: 96 }
export const contentType = "image/png"

export default async function Icon() {
  const avatar = await readFile(join(process.cwd(), "public", "rox.png"))
  const src = `data:image/png;base64,${avatar.toString("base64")}`

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          padding: 5,
          borderRadius: "50%",
          background: "#55B9D5",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            padding: 3,
            borderRadius: "50%",
            background: "#101113",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt=""
            width={80}
            height={80}
            style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }}
          />
        </div>
      </div>
    ),
    size
  )
}
