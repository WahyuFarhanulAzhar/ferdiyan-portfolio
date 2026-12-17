"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import type { Site } from "@/lib/types";

gsap.registerPlugin(useGSAP);

export type NavLink = { href: string; label: string; count: number };

type Props = {
  id: string;
  open: boolean;
  links: NavLink[];
  site: Site;
  pathname: string;
  onClose: () => void;
};

const pad = (n: number) => String(n).padStart(2, "0");

export default function MobileMenu({ id, open, links, site, pathname, onClose }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline>(null);
  const reduce = useRef(false);

  // One timeline, played forward to open and reversed to close.
  // The panel wipes down like a curtain, then the categories rise into place.
  useGSAP(
    () => {
      tl.current = gsap
        .timeline({ paused: true })
        .set(root.current, { autoAlpha: 1 })
        .fromTo(
          root.current,
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "power4.inOut" }
        )
        .fromTo(
          ".mmenu__word",
          { yPercent: 110 },
          { yPercent: 0, duration: 0.9, ease: "power4.out", stagger: 0.06 },
          0.38
        )
        .fromTo(
          ".mmenu__foot > *",
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.6, ease: "power4.out", stagger: 0.05 },
          0.6
        );

      reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    },
    { scope: root }
  );

  useEffect(() => {
    const t = tl.current;
    if (!t) return;
    const speed = reduce.current ? 8 : 1;
    if (open) {
      t.timeScale(speed).play();
      root.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    } else {
      // Closing is a touch quicker than opening — leaving should feel light.
      t.timeScale(speed * 1.5).reverse();
    }
  }, [open]);

  // Scroll lock + Esc while open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div ref={root} id={id} className="mmenu" inert={!open} aria-hidden={!open}>
      <nav aria-label="Categories">
        <ul className="mmenu__list">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <li key={l.href} className="mmenu__item">
                <Link
                  href={l.href}
                  className="mmenu__link"
                  aria-current={active ? "page" : undefined}
                  onClick={onClose}
                >
                  <span className="mmenu__word">
                    {l.label}
                    <sup className="mmenu__count label">{pad(l.count)}</sup>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mmenu__foot label">
        {site.instagram && (
          <a href={site.instagram} target="_blank" rel="noreferrer">
            Instagram
          </a>
        )}
        {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
      </div>
    </div>
  );
}
