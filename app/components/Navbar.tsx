"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import {
  HomeIcon,
  DocumentTextIcon,
  TrophyIcon,
  EnvelopeIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline"
import roxAvatar from "../assets/rox.jpeg"


function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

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

const CONTACT_EMAIL =
  "mailto:rahulkundan60@gmail.com?subject=An%20Opportunity%20for%200xrox&body=Hey%200xrox,"

const LINKEDIN_URL = "https://www.linkedin.com/in/rahul-kundan-63b4b3248/"

// Mobile menu rows slide in one after another
const ROW_DELAYS = ["delay-[70ms]", "delay-[110ms]", "delay-[150ms]", "delay-[190ms]"]

export default function Navbar() {
  const pathname = usePathname()
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  // The menu remembers which page it was opened on, so it closes by itself
  // whenever the route changes (link taps, back/forward buttons).
  const [openedOn, setOpenedOn] = useState<string | null>(null)
  const isOpen = openedOn === pathname

  const openMenu = () => setOpenedOn(pathname)
  const closeMenu = () => setOpenedOn(null)
  const toggleMenu = () => (isOpen ? closeMenu() : openMenu())

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  // While the menu is open: lock page scroll, close on Escape,
  // and close if the screen grows to desktop width.
  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenedOn(null)
        menuButtonRef.current?.focus()
      }
    }

    const desktopQuery = window.matchMedia("(min-width: 768px)")
    const handleBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) setOpenedOn(null)
    }

    document.addEventListener("keydown", handleKeyDown)
    desktopQuery.addEventListener("change", handleBreakpoint)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener("keydown", handleKeyDown)
      desktopQuery.removeEventListener("change", handleBreakpoint)
    }
  }, [isOpen])

  return (
    <div className="sticky top-0 z-50">
      <header
        className="
          relative z-10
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
            h-14 md:h-auto
            max-w-6xl
            items-center
            justify-between
            px-4 sm:px-6
            md:py-3.5
          "
        >
          {/* BRAND — see-through glass box on mobile, boxed on desktop (unchanged) */}

          <Link
            href="/"
            onClick={closeMenu}
            className="
              group
              flex items-center gap-2.5
              h-10 md:h-auto
              rounded-xl
              border border-white/[0.08] md:border-surface-border
              bg-white/[0.04] md:bg-surface/80
              pl-1.5 pr-3 md:px-3 md:py-2
              transition-all duration-300
              active:bg-white/[0.07]
              md:hover:border-accent/50
              md:hover:bg-surface-card
              md:hover:shadow-lg md:hover:shadow-accent/5
            "
          >
            <div
              className="
                relative
                w-7 h-7 md:w-9 md:h-9
                shrink-0
                overflow-hidden
                rounded-full
                border border-accent/30
                transition-all duration-300
                group-hover:border-accent/70
                md:group-hover:scale-105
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
                text-sm md:text-base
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

          {/* MOBILE MENU BUTTON — three lines; the middle one fades and the others cross into an X */}

          <button
            ref={menuButtonRef}
            type="button"
            onClick={toggleMenu}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className={`
              md:hidden
              flex items-center justify-center
              w-10 h-10
              rounded-xl
              border
              transition-colors duration-300
              ${
                isOpen
                  ? "border-accent/40 bg-accent/10 text-accent"
                  : "border-white/[0.08] bg-white/[0.04] text-foreground/80 hover:text-accent active:bg-white/[0.07]"
              }
            `}
          >
            <span aria-hidden="true" className="relative block h-3 w-[18px]">
              <span
                className={`
                  absolute left-0
                  h-[1.5px] w-full
                  rounded-full
                  bg-current
                  transition-all duration-300
                  ${isOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"}
                `}
              />
              <span
                className={`
                  absolute left-0 top-1/2
                  h-[1.5px] w-full
                  -translate-y-1/2
                  rounded-full
                  bg-current
                  transition-all duration-300
                  ${isOpen ? "scale-x-0 opacity-0" : "scale-x-100 opacity-100"}
                `}
              />
              <span
                className={`
                  absolute left-0
                  h-[1.5px] w-full
                  rounded-full
                  bg-current
                  transition-all duration-300
                  ${
                    isOpen
                      ? "top-1/2 -translate-y-1/2 -rotate-45"
                      : "top-full -translate-y-full"
                  }
                `}
              />
            </span>
          </button>
        </nav>

        {/* MOBILE MENU — glass card that springs out of the menu button */}

        <div
          id="mobile-navigation"
          aria-hidden={!isOpen}
          className={`
            md:hidden
            absolute right-3 sm:right-5 top-[calc(100%+0.75rem)]
            w-56
            origin-[calc(100%_-_24px)_-6px]
            rounded-[18px] rounded-tr-xl
            border border-white/[0.08]
            bg-linear-to-b from-[#1C2025] to-[#15181C]
            p-1.5
            shadow-[0_0_0_1px_rgba(0,0,0,0.35),0_28px_60px_-14px_rgba(0,0,0,0.85)]
            transition-[opacity,scale,translate,filter,visibility]
            motion-reduce:transition-none
            ${
              isOpen
                ? "visible translate-y-0 scale-100 opacity-100 blur-none duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                : "invisible pointer-events-none -translate-y-1.5 scale-[0.92] opacity-0 blur-[3px] duration-150 ease-in"
            }
          `}
        >
          {/* POINTER — a soft tail that points up to the menu button */}

          <svg
            aria-hidden="true"
            viewBox="0 0 22 7"
            className="pointer-events-none absolute -top-[7px] right-3 h-[7px] w-[22px]"
          >
            <path
              d="M0 6.5C4 6.5 6.5 4.2 8.4 2.3C9.8 0.9 12.2 0.9 13.6 2.3C15.5 4.2 18 6.5 22 6.5V7H0Z"
              fill="#1C2025"
              stroke="#1C2025"
            />
            <path
              d="M0 6.5C4 6.5 6.5 4.2 8.4 2.3C9.8 0.9 12.2 0.9 13.6 2.3C15.5 4.2 18 6.5 22 6.5"
              fill="none"
              stroke="rgba(255,255,255,0.08)"
            />
          </svg>

          {/* LIGHT — soft cyan glow under the pointer + a lit top edge */}

          <span
            aria-hidden="true"
            className="
              pointer-events-none
              absolute -top-10 right-0
              h-24 w-16
              rounded-full
              bg-accent/30
              blur-2xl
            "
          />

          <span
            aria-hidden="true"
            className="
              pointer-events-none
              absolute inset-x-6 top-0
              h-px
              bg-linear-to-r from-transparent via-white/20 to-transparent
            "
          />

          <ul className="relative space-y-0.5">
            {navItems.map((item, index) => {
              const active = isActive(item.href)
              const Icon = item.icon

              return (
                <li
                  key={item.href}
                  className={`
                    transition-[opacity,translate]
                    motion-reduce:transition-none
                    ${
                      isOpen
                        ? `translate-y-0 opacity-100 duration-300 ease-out ${ROW_DELAYS[index]}`
                        : "-translate-y-1 opacity-0 duration-100 delay-0"
                    }
                  `}
                >
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={active ? "page" : undefined}
                    tabIndex={isOpen ? 0 : -1}
                    className={`
                      group
                      flex items-center gap-3
                      rounded-xl
                      py-1.5 pl-1.5 pr-3
                      text-sm font-medium
                      transition-[background-color,color,scale] duration-200
                      active:scale-[0.98]
                      ${
                        active
                          ? "bg-linear-to-r from-accent/[0.14] via-accent/[0.05] to-transparent text-accent"
                          : "text-foreground/80 hover:bg-white/[0.04] hover:text-foreground active:bg-white/[0.06]"
                      }
                    `}
                  >
                    <span
                      className={`
                        flex h-7 w-7 shrink-0
                        items-center justify-center
                        rounded-md
                        border
                        transition-colors duration-200
                        ${
                          active
                            ? "border-accent/30 bg-accent/15 text-accent shadow-[0_0_14px_-3px_rgba(85,185,213,0.6)]"
                            : "border-white/[0.06] bg-white/[0.03] text-foreground/55 group-hover:text-foreground"
                        }
                      `}
                    >
                      <Icon className="h-4 w-4" />
                    </span>

                    <span className="flex-1">{item.name}</span>

                    {active ? (
                      <span
                        aria-hidden="true"
                        className="
                          h-1.5 w-1.5
                          rounded-full
                          bg-accent
                          shadow-[0_0_0_3px_rgba(85,185,213,0.15),0_0_10px_rgba(85,185,213,0.9)]
                        "
                      />
                    ) : (
                      <ChevronRightIcon
                        strokeWidth={2}
                        className="
                          h-3.5 w-3.5
                          text-foreground/25
                          transition-all duration-200
                          group-hover:translate-x-0.5
                          group-hover:text-foreground/60
                        "
                      />
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>

          <div
            aria-hidden="true"
            className="mx-2 my-1.5 h-px bg-linear-to-r from-transparent via-white/10 to-transparent"
          />

          {/* CONTACT */}

          <div
            className={`
              relative
              flex items-center gap-1.5
              transition-[opacity,translate]
              motion-reduce:transition-none
              ${
                isOpen
                  ? `translate-y-0 opacity-100 duration-300 ease-out ${ROW_DELAYS[3]}`
                  : "-translate-y-1 opacity-0 duration-100 delay-0"
              }
            `}
          >
            <a
              href={CONTACT_EMAIL}
              tabIndex={isOpen ? 0 : -1}
              className="
                relative
                flex h-10 flex-1
                items-center justify-center gap-2
                overflow-hidden
                rounded-xl
                border border-accent/25
                bg-linear-to-b from-accent/[0.16] to-accent/[0.06]
                text-sm font-semibold
                text-accent
                shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]
                transition-[border-color,color,scale] duration-200
                hover:border-accent/45
                hover:text-accent-hover
                active:scale-[0.98]
              "
            >
              {/* a soft shine sweeps across once the menu is open */}
              <span
                aria-hidden="true"
                className={`
                  pointer-events-none
                  absolute inset-y-0 left-0
                  w-1/2
                  -skew-x-12
                  bg-linear-to-r from-transparent via-white/20 to-transparent
                  motion-reduce:hidden
                  ${
                    isOpen
                      ? "translate-x-[260%] transition-[translate] duration-1000 ease-out delay-[420ms]"
                      : "-translate-x-full"
                  }
                `}
              />
              <EnvelopeIcon className="h-4 w-4 shrink-0" />
              Reach out
            </a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={isOpen ? 0 : -1}
              aria-label="Visit 0xrox on LinkedIn"
              className="
                flex h-10 w-10 shrink-0
                items-center justify-center
                rounded-xl
                border border-white/[0.08]
                bg-white/[0.03]
                text-muted
                transition-[background-color,border-color,color,scale] duration-200
                hover:border-accent/30
                hover:text-accent
                active:scale-[0.96]
                active:bg-white/[0.06]
              "
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </header>

      {/* BACKDROP — dims and softly blurs the page behind the open menu */}

      <div
        aria-hidden="true"
        onClick={closeMenu}
        className={`
          md:hidden
          fixed inset-0
          bg-black/40
          backdrop-blur-[3px]
          transition-[opacity,visibility] duration-300
          motion-reduce:transition-none
          ${
            isOpen
              ? "visible opacity-100 pointer-events-auto"
              : "invisible opacity-0 pointer-events-none"
          }
        `}
      />
    </div>
  )
}
