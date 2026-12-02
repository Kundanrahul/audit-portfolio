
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
  ArrowUpRightIcon,
} from "@heroicons/react/24/outline"
import roxAvatar from "../assets/rox.jpeg"

const navItems = [
  {
    name: "Home",
    href: "/",
    icon: HomeIcon,
    number: "01",
  },
  {
    name: "Findings",
    href: "/findings",
    icon: DocumentTextIcon,
    number: "02",
  },
  {
    name: "Contests",
    href: "/contests",
    icon: TrophyIcon,
    number: "03",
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
      <header
        className="
          fixed md:sticky
          top-0 left-0
          z-50
          w-full
          border-b border-surface-border/80
          bg-[#101113]/85
          backdrop-blur-xl
          shadow-lg shadow-black/10
        "
      >
        <nav
          className="
            mx-auto
            flex
            max-w-6xl
            items-center
            justify-between
            px-4 sm:px-6
            py-3 sm:py-3.5
          "
        >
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
            <div
              className="
                relative
                w-8 h-8 sm:w-9 sm:h-9
                shrink-0
                overflow-hidden
                rounded-full
                border border-accent/30
                transition-all duration-300
                group-hover:border-accent/70
                group-hover:scale-105
              "
            >
              <Image
                src={roxAvatar}
                alt="0xROX avatar"
                fill
                sizes="36px"
                className="object-cover"
              />
            </div>

            <span
              className="
                text-sm sm:text-base
                font-bold
                tracking-wide
                text-foreground
                transition-colors duration-300
                group-hover:text-accent
              "
            >
              0x<span className="text-accent">rox</span>
            </span>
          </Link>

          {/* DESKTOP NAVIGATION — UNCHANGED */}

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
                  <Icon
                    className="
                      w-[18px] h-[18px]
                      transition-transform duration-300
                      group-hover:scale-110
                    "
                  />

                  {item.name}

                  <span
                    className={`
                      absolute bottom-0 left-4 right-4
                      h-[2px] rounded-full
                      bg-accent
                      transition-all duration-300
                      ${
                        active
                          ? "opacity-100 scale-x-100"
                          : "opacity-0 scale-x-50 group-hover:opacity-60 group-hover:scale-x-100"
                      }
                    `}
                  />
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
            className={`
              md:hidden
              relative
              flex items-center justify-center
              w-10 h-10
              rounded-xl
              border
              transition-all duration-300
              active:scale-95
              ${
                isOpen
                  ? "border-accent/40 bg-accent/10 text-accent"
                  : "border-surface-border bg-surface text-foreground hover:border-accent/40 hover:text-accent"
              }
            `}
          >
            {isOpen ? (
              <XMarkIcon className="w-5 h-5" />
            ) : (
              <Bars3Icon className="w-5 h-5" />
            )}
          </button>
        </nav>
      </header>

      {/* MOBILE HEADER SPACER */}

      <div className="h-[62px] md:h-0" />

      {/* MOBILE NAVIGATION BACKDROP */}

      <div
        aria-hidden={!isOpen}
        onClick={() => setIsOpen(false)}
        className={`
          md:hidden
          fixed inset-0 top-[62px]
          z-40
          bg-black/30
          backdrop-blur-[2px]
          transition-opacity duration-300
          ${
            isOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }
        `}
      />

      {/* MOBILE NAVIGATION PANEL */}

      <div
        id="mobile-navigation"
        aria-hidden={!isOpen}
        className={`
          md:hidden
          fixed
          top-[70px]
          left-3 right-3
          z-50
          rounded-2xl
          border border-surface-border
          bg-[#15181C]/[98%]
          shadow-2xl shadow-black/40
          backdrop-blur-2xl
          transition-all duration-300 ease-out
          ${
            isOpen
              ? "opacity-100 translate-y-0 scale-100 visible pointer-events-auto"
              : "opacity-0 -translate-y-2 scale-[0.98] invisible pointer-events-none"
          }
        `}
      >
        <div className="p-2.5">
          <div className="flex flex-col gap-1">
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
                    group
                    relative
                    flex items-center justify-between
                    min-h-[58px]
                    px-4
                    rounded-xl
                    border
                    transition-all duration-200
                    ${
                      active
                        ? "border-accent/20 bg-accent/[0.08] text-accent"
                        : "border-transparent text-foreground/80 hover:border-surface-border hover:bg-white/[0.025] hover:text-foreground"
                    }
                  `}
                >
                  <span className="flex items-center gap-3.5">
                    <span
                      className={`
                        flex items-center justify-center
                        w-9 h-9
                        rounded-lg
                        border
                        transition-colors duration-200
                        ${
                          active
                            ? "border-accent/20 bg-accent/10 text-accent"
                            : "border-surface-border/70 bg-surface/80 text-muted group-hover:text-accent"
                        }
                      `}
                    >
                      <Icon className="w-[18px] h-[18px]" />
                    </span>

                    <span className="flex flex-col gap-0.5">
                      <span className="text-[13px] font-semibold tracking-wide">
                        {item.name}
                      </span>
                      <span
                        className={`
                          text-[9px]
                          font-medium
                          tracking-[0.16em]
                          ${
                            active
                              ? "text-accent/65"
                              : "text-muted/65"
                          }
                        `}
                      >
                        {item.number}
                      </span>
                    </span>
                  </span>

                  <span className="flex items-center gap-3">
                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_rgba(85,185,213,0.45)]" />
                    )}

                    <ArrowUpRightIcon
                      className={`
                        w-4 h-4
                        transition-all duration-200
                        ${
                          active
                            ? "text-accent/70"
                            : "text-muted/40 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        }
                      `}
                    />
                  </span>
                </Link>
              )
            })}
          </div>

          {/* PANEL FOOTER */}

          <div className="mt-2 flex items-center justify-between border-t border-surface-border/70 px-3 pt-3 pb-1">
            <span className="text-[9px] font-medium uppercase tracking-[0.17em] text-muted/70">
              0xrox
            </span>

            <span className="text-[9px] tracking-wide text-muted/60">
              Web3 Security Research
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
