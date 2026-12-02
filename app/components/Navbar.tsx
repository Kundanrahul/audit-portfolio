
"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import {
  HomeIcon,
  DocumentTextIcon,
  TrophyIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline"
import roxAvatar from "../assets/rox.jpeg"

const navItems = [
  {
    name: "Home",
    href: "/",
    icon: HomeIcon,
  },
  {
    name: "Findings",
    href: "/findings",
    icon: DocumentTextIcon,
  },
  {
    name: "Contests",
    href: "/contests",
    icon: TrophyIcon,
  },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <div className="relative z-50">

      {/* NAVBAR */}

      <header className="
        fixed md:sticky
        top-0 left-0
        z-50
        w-full
        border-b border-surface-border/80
        bg-[#101113]/85
        backdrop-blur-xl
        shadow-lg shadow-black/10
      ">

        <nav className="
          mx-auto
          flex
          max-w-6xl
          items-center
          justify-between
          px-4 sm:px-6
          py-3 sm:py-3.5
        ">

          {/* BRAND */}

          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="
              group
              flex items-center gap-2.5
              rounded-xl
              border border-surface-border
              bg-surface/80
              px-3 py-2
              transition-all duration-300
              hover:border-accent/50
              hover:bg-surface-card
              hover:shadow-lg hover:shadow-accent/5
            "
          >
            <div className="
              relative
              w-8 h-8 sm:w-9 sm:h-9
              shrink-0
              overflow-hidden
              rounded-full
              border border-accent/30
              transition-all duration-300
              group-hover:border-accent/70
              group-hover:scale-105
            ">
              <Image
                src={roxAvatar}
                alt="0xROX avatar"
                fill
                sizes="36px"
                className="object-cover"
              />
            </div>

            <span className="
              text-sm sm:text-base
              font-bold
              tracking-wide
              text-foreground
              transition-colors duration-300
              group-hover:text-accent
            ">
              0x<span className="text-accent">rox</span>
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}

          <div className="hidden md:flex items-center gap-1">

            {navItems.map((item) => {
              const active = isActive(item.href)
              const Icon = item.icon

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`
                    group relative
                    flex items-center gap-2
                    px-4 py-2.5
                    rounded-lg
                    text-xs font-semibold
                    uppercase tracking-wider
                    transition-all duration-300
                    ${
                      active
                        ? "bg-accent/10 text-accent"
                        : "text-muted hover:bg-surface hover:text-accent"
                    }
                  `}
                >
                  <Icon className={`
                    w-[18px] h-[18px]
                    transition-transform duration-300
                    group-hover:scale-110
                  `} />

                  {item.name}

                  {/* Active indicator */}

                  <span className={`
                    absolute bottom-0 left-4 right-4
                    h-[2px] rounded-full
                    bg-accent
                    transition-all duration-300
                    ${
                      active
                        ? "opacity-100 scale-x-100"
                        : "opacity-0 scale-x-50 group-hover:opacity-60 group-hover:scale-x-100"
                    }
                  `} />

                </Link>
              )
            })}

          </div>

          {/* MOBILE MENU BUTTON */}

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className="
              md:hidden
              flex items-center justify-center
              w-10 h-10
              rounded-xl
              border border-surface-border
              bg-surface
              text-foreground
              transition-all duration-200
              hover:border-accent/50
              hover:text-accent
              active:scale-95
            "
          >
            {isOpen ? (
              <XMarkIcon className="w-5 h-5" />
            ) : (
              <Bars3Icon className="w-5 h-5" />
            )}
          </button>

        </nav>
      </header>

      {/* FIXED HEADER SPACER */}

      <div className="h-[62px] md:h-0" />

      {/* MOBILE NAVIGATION */}

      <div
        id="mobile-navigation"
        aria-hidden={!isOpen}
        className={`
          md:hidden
          fixed top-[62px] left-0
          z-40
          w-full
          border-b border-surface-border
          bg-[#101113]/95
          backdrop-blur-xl
          shadow-2xl shadow-black/30
          transition-all duration-300 ease-out
          ${
            isOpen
              ? "opacity-100 translate-y-0 visible pointer-events-auto"
              : "opacity-0 -translate-y-3 invisible pointer-events-none"
          }
        `}
      >

        <div className="max-w-6xl mx-auto px-4 py-4">

          <p className="
            mb-3 px-2
            text-[9px]
            font-semibold
            tracking-[0.2em]
            uppercase
            text-muted
          ">
            Navigation
          </p>

          <div className="flex flex-col gap-2">

            {navItems.map((item) => {
              const active = isActive(item.href)
              const Icon = item.icon

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={active ? "page" : undefined}
                  tabIndex={isOpen ? 0 : -1}
                  className={`
                    flex items-center justify-between
                    px-4 py-3.5
                    rounded-xl
                    border
                    transition-all duration-200
                    ${
                      active
                        ? "border-accent/30 bg-accent/10 text-accent"
                        : "border-transparent bg-surface/60 text-foreground/80 hover:border-surface-border hover:bg-surface-card hover:text-accent"
                    }
                  `}
                >

                  <span className="flex items-center gap-3">

                    <Icon className="w-5 h-5" />

                    <span className="text-sm font-semibold tracking-wide">
                      {item.name}
                    </span>

                  </span>

                  {active && (
                    <span className="w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_8px_rgba(85,185,213,0.5)]" />
                  )}

                </Link>
              )
            })}

          </div>

          <div className="mt-4 pt-3 border-t border-surface-border/70">
            <p className="text-[10px] text-muted text-center tracking-wide">
              0xROX · WEB3 SECURITY RESEARCH
            </p>
          </div>

        </div>
      </div>

    </div>
  )
}
