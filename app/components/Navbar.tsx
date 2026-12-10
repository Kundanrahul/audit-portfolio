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
            onClick={closeMenu}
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

          {/* MOBILE MENU BUTTON — two lines that cross into an X */}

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
                  ? "border-accent/40 text-accent"
                  : "border-surface-border bg-surface/80 text-foreground hover:text-accent"
              }
            `}
          >
            <span aria-hidden="true" className="relative block h-2.5 w-[18px]">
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

        {/* MOBILE MENU — drops down from the header */}

        <div
          id="mobile-navigation"
          aria-hidden={!isOpen}
          className={`
            md:hidden
            absolute inset-x-0 top-full
            border-b border-surface-border/80
            bg-background
            shadow-xl shadow-black/40
            transition-all duration-300 ease-out
            ${
              isOpen
                ? "visible translate-y-0 opacity-100"
                : "invisible -translate-y-1 opacity-0 pointer-events-none"
            }
          `}
        >
          <div className="mx-auto max-w-6xl px-4 pt-3 pb-4 sm:px-6">

            <ul className="flex flex-col gap-2">
              {navItems.map((item, index) => {
                const active = isActive(item.href)

                return (
                  <li
                    key={item.href}
                    style={{
                      transitionDelay: isOpen ? `${50 + index * 40}ms` : "0ms",
                    }}
                    className={`
                      transition-all duration-300 ease-out
                      ${isOpen ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"}
                    `}
                  >
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={active ? "page" : undefined}
                      tabIndex={isOpen ? 0 : -1}
                      className={`
                        flex items-center justify-between
                        rounded-xl
                        border
                        px-4 py-3.5
                        text-[13px]
                        font-semibold
                        uppercase
                        tracking-[0.14em]
                        transition-colors duration-200
                        ${
                          active
                            ? "border-accent/30 bg-accent/[0.06] text-accent"
                            : "border-surface-border/70 bg-white/[0.015] text-foreground/70 hover:border-surface-border hover:bg-white/[0.03] hover:text-foreground active:bg-white/[0.04]"
                        }
                      `}
                    >
                      {item.name}

                      {active && (
                        <span
                          aria-hidden="true"
                          className="
                            h-1.5 w-1.5
                            rounded-full
                            bg-accent
                            shadow-[0_0_8px_rgba(85,185,213,0.7)]
                          "
                        />
                      )}
                    </Link>
                  </li>
                )
              })}
            </ul>

            {/* CONTACT */}

            <div
              style={{ transitionDelay: isOpen ? "170ms" : "0ms" }}
              className={`
                mt-3
                flex items-center gap-2
                border-t border-surface-border/60
                pt-3
                transition-all duration-300 ease-out
                ${isOpen ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"}
              `}
            >
              <a
                href={CONTACT_EMAIL}
                tabIndex={isOpen ? 0 : -1}
                className="
                  inline-flex
                  h-10 flex-1
                  items-center justify-center
                  gap-2
                  rounded-lg
                  border border-surface-border
                  text-xs
                  font-semibold
                  uppercase
                  tracking-[0.14em]
                  text-muted
                  transition-colors duration-200
                  hover:border-accent/40
                  hover:text-accent
                  active:bg-white/[0.03]
                "
              >
                <EnvelopeIcon className="h-4 w-4" />
                Reach out
              </a>

              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={isOpen ? 0 : -1}
                aria-label="Visit 0xrox on LinkedIn"
                className="
                  inline-flex
                  h-10 w-10 shrink-0
                  items-center justify-center
                  rounded-lg
                  border border-surface-border
                  text-muted
                  transition-colors duration-200
                  hover:border-accent/40
                  hover:text-accent
                  active:bg-white/[0.03]
                "
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* BACKDROP — dims the page behind the open menu */}

      <div
        aria-hidden="true"
        onClick={closeMenu}
        className={`
          md:hidden
          fixed inset-0
          bg-black/40
          transition-opacity duration-300
          ${
            isOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }
        `}
      />
    </div>
  )
}
