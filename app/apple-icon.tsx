import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import { join } from "node:path"

// Home-screen icon for iPhones and iPads, made from public/rox.png
// when the site builds. Same ringed avatar on your dark background.

export const size = { width: 180, height: 180 }
export const contentType = "image/png"

export default async function AppleIcon() {
  const avatar = await readFile(join(process.cwd(), "public", "rox.png"))
  const src = `data:image/png;base64,${avatar.toString("base64")}`

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#101113",
        }}
      >
        <div
          style={{
            width: 150,
            height: 150,
            display: "flex",
            padding: 7,
            borderRadius: "50%",
            background: "#55B9D5",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              padding: 4,
              borderRadius: "50%",
              background: "#101113",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt=""
              width={128}
              height={128}
              style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }}
            />
          </div>
        </div>
      </div>
    ),
    size
  )
}
