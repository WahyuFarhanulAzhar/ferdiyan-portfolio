"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import type { Site } from "@/lib/types";
import MobileMenu, { type NavLink } from "./MobileMenu";

gsap.registerPlugin(useGSAP);

const pad = (n: number) => String(n).padStart(2, "0");

export default function Header({ site, links }: { site: Site; links: NavLink[] }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const indicatorRef = useRef<HTMLLIElement>(null);
  const placed = useRef(false);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Desktop: slide the underline to the active category — tells the user "you moved here".
  const { contextSafe } = useGSAP(
    () => {
      const list = listRef.current;
      const bar = indicatorRef.current;
      const active = list?.querySelector<HTMLElement>('[aria-current="page"] .nav__label');
      if (!list || !bar || !active || !active.offsetWidth) return; // nav hidden on mobile

      const to = { x: active.offsetLeft, scaleX: active.offsetWidth, opacity: 1 };
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!placed.current || reduce) {
        gsap.set(bar, to);
        placed.current = true;
      } else {
        gsap.to(bar, { ...to, duration: 0.6, ease: "power4.out" });
      }
    },
    { dependencies: [pathname], scope: listRef }
  );

  // Re-measure the underline when crossing breakpoints; close the menu on desktop.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = contextSafe(() => {
      if (mq.matches) setMenuOpen(false);
      const bar = indicatorRef.current;
      const active = listRef.current?.querySelector<HTMLElement>('[aria-current="page"] .nav__label');
      if (bar && active?.offsetWidth) {
        gsap.set(bar, { x: active.offsetLeft, scaleX: active.offsetWidth, opacity: 1 });
        placed.current = true;
      }
    });
    mq.addEventListener("change", onChange);
    window.addEventListener("resize", onChange);
    return () => {
      mq.removeEventListener("change", onChange);
      window.removeEventListener("resize", onChange);
    };
  }, [contextSafe]);

  return (
    <>
      <header className={`header${menuOpen ? " is-menu-open" : ""}`}>
        <div className="header__inner">
          <Link href="/" className="brand" onClick={closeMenu}>
            {site.name}
          </Link>

          <nav className="nav" aria-label="Categories">
            <ul className="nav__list label" ref={listRef}>
              {links.map((l) => {
                const active = pathname === l.href;
                return (
                  <li key={l.href}>
                    <Link href={l.href} className="nav__link" aria-current={active ? "page" : undefined}>
                      <span className="nav__label">{l.label}</span>
                      <sup className="nav__count">{pad(l.count)}</sup>
                    </Link>
                  </li>
                );
              })}
              <li className="nav__indicator" ref={indicatorRef} aria-hidden />
            </ul>
          </nav>

          <div className="meta label">
            {site.instagram && (
              <a href={site.instagram} target="_blank" rel="noreferrer">
                Instagram
              </a>
            )}
            {site.email && <a href={`mailto:${site.email}`}>Contact</a>}
          </div>

          <button
            type="button"
            className="burger label"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="burger__text">
              <span>Menu</span>
              <span aria-hidden>Close</span>
            </span>
            <span className="burger__icon" aria-hidden>
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>

      {/* Rendered outside <header>: its backdrop-filter would trap a fixed child. */}
      <MobileMenu id="mobile-menu" open={menuOpen} links={links} site={site} pathname={pathname} onClose={closeMenu} />
    </>
  );
}
