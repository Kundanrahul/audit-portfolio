
import type { Metadata } from "next"
import { Share_Tech_Mono } from "next/font/google"
import { SiLinkedin } from "react-icons/si"
import "./globals.css"
import Navbar from "./components/Navbar"

const hackerFont = Share_Tech_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-hacker",
})

export const metadata: Metadata = {
  title: "0xrox | Web3 Security Researcher | Protocol Engineer",
  description:
    "Transparent, reproducible smart contract audits with actionable findings and proofs of concept.",
  icons: { icon: "/rox.png" },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`
          ${hackerFont.variable}
          antialiased
          min-h-screen
          flex flex-col
          bg-background
          text-foreground
        `}
      >

        {/* NAVBAR */}

        <Navbar />

        {/* PAGE CONTENT */}

        <div className="flex-1">
          {children}
        </div>

        {/* FOOTER */}

        <footer className="
          mt-auto
          border-t border-surface-border
          bg-[#101113]/90
        ">

          <div className="
            mx-auto
            flex max-w-6xl
            items-center justify-between
            gap-4
            px-4 sm:px-6
            py-4 sm:py-5
          ">

            {/* COPYRIGHT */}

            <p className="
              text-[10px] sm:text-xs
              font-semibold
              tracking-wide
              text-muted
            ">
              © {new Date().getFullYear()} 0xrox
            </p>

            {/* LINKEDIN */}

            <a
              href="https://www.linkedin.com/in/rahul-kundan-63b4b3248/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit 0xrox on LinkedIn"
              className="
                inline-flex items-center justify-center
                rounded-lg
                border border-surface-border
                bg-surface/70
                p-2
                text-muted
                transition-all duration-300
                hover:border-accent/40
                hover:bg-accent/10
                hover:text-accent
              "
            >
              <SiLinkedin className="h-4 w-4 sm:h-5 sm:w-5" />
            </a>

          </div>

        </footer>

      </body>
    </html>
  )
}
