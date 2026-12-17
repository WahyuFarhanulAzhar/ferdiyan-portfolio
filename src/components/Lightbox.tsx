"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import type { Photo } from "@/lib/types";
import { loaderFor } from "@/lib/image";

gsap.registerPlugin(useGSAP);

type Props = {
  photos: Photo[];
  index: number;
  onChange: (i: number) => void;
  onClose: () => void;
};

const pad = (n: number) => String(n).padStart(2, "0");

export default function Lightbox({ photos, index, onChange, onClose }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const dir = useRef(0); // -1 prev, 1 next, 0 opening
  const closing = useRef(false);
  const touchX = useRef<number | null>(null);

  const photo = photos[index];
  const total = photos.length;
  const reduce = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const go = (step: number) => {
    dir.current = step;
    onChange((index + step + total) % total);
  };

  const close = () => {
    if (closing.current) return;
    closing.current = true;
    if (reduce()) return onClose();
    gsap.to(root.current, { autoAlpha: 0, duration: 0.35, ease: "power2.out", onComplete: onClose });
  };

  // Open: overlay fades, photo rises in.
  useGSAP(
    () => {
      if (reduce()) return;
      gsap.from(root.current, { autoAlpha: 0, duration: 0.4, ease: "power2.out" });
      gsap.from(".lightbox__bar, .lightbox__foot", { autoAlpha: 0, y: 8, duration: 0.6, delay: 0.15, ease: "power4.out" });
    },
    { scope: root }
  );

  // Change: new photo slides in from the side it came from.
  useGSAP(
    () => {
      if (reduce()) return;
      const fromOpen = dir.current === 0;
      gsap.fromTo(
        stage.current,
        { autoAlpha: 0, x: dir.current * 40, y: fromOpen ? 24 : 0, scale: fromOpen ? 0.97 : 1 },
        { autoAlpha: 1, x: 0, y: 0, scale: 1, duration: fromOpen ? 0.8 : 0.6, ease: "power4.out" }
      );
    },
    { dependencies: [index], scope: root }
  );

  // Keyboard, scroll lock, initial focus.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  useEffect(() => {
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = overflow;
    };
  }, []);

  const prev = photos[(index - 1 + total) % total];
  const next = photos[(index + 1) % total];

  return (
    <div
      ref={root}
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      }}
    >
      <div className="lightbox__bar label">
        <span>
          {pad(index + 1)} / {pad(total)}
        </span>
        <button ref={closeBtn} type="button" className="lightbox__close label" onClick={close}>
          Close
        </button>
      </div>

      <div className="lightbox__stage" ref={stage} onClick={close}>
        <Image key={photo.id} src={photo.src} alt={photo.title} fill sizes="100vw" loading="eager" fetchPriority="high" loader={loaderFor(photo.src)} />
      </div>

      {/* Warm the cache for neighbours so stepping through feels instant. */}
      <div hidden style={{ position: "relative" }}>
        <Image src={prev.src} alt="" fill sizes="100vw" loading="eager" loader={loaderFor(prev.src)} />
        <Image src={next.src} alt="" fill sizes="100vw" loading="eager" loader={loaderFor(next.src)} />
      </div>

      <div className="lightbox__foot">
        <p className="lightbox__title" style={{ margin: 0 }}>
          {photo.title}
          <span className="label">{photo.category}</span>
        </p>
        <div className="lightbox__arrows">
          <button type="button" className="lightbox__arrow" onClick={() => go(-1)} aria-label="Previous photo">
            <Arrow flip />
          </button>
          <button type="button" className="lightbox__arrow" onClick={() => go(1)} aria-label="Next photo">
            <Arrow />
          </button>
        </div>
      </div>
    </div>
  );
}

function Arrow({ flip }: { flip?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}
