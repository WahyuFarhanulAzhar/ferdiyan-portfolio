"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { Photo } from "@/lib/types";
import { loaderFor } from "@/lib/image";
import Lightbox from "./Lightbox";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SIZES = "(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw";

export default function Gallery({ photos }: { photos: Photo[] }) {
  const scope = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const lastTile = useRef<HTMLButtonElement | null>(null);

  // Reveal: each frame "develops" upward out of the dark as it scrolls into view.
  useGSAP(
    () => {
      const tiles = gsap.utils.toArray<HTMLElement>(".tile");
      const shown = "inset(0% 0% 0% 0%)";

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(tiles, { clipPath: shown });
        return;
      }

      ScrollTrigger.batch(tiles, {
        start: "top 95%",
        once: true,
        onEnter: (batch) => {
          gsap.fromTo(
            batch,
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: shown, duration: 1.1, ease: "power4.out", stagger: 0.07 }
          );
          gsap.fromTo(
            batch.map((t) => t.querySelector(".tile__media")),
            { scale: 1.2, yPercent: 6 },
            { scale: 1, yPercent: 0, duration: 1.5, ease: "power4.out", stagger: 0.07 }
          );
        },
      });
    },
    { scope, dependencies: [photos] }
  );

  const close = useCallback(() => {
    setOpen(null);
    lastTile.current?.focus({ preventScroll: true });
  }, []);

  return (
    <section className="gallery" ref={scope}>
      {photos.length === 0 && <p className="gallery__empty label">No photos yet.</p>}
      <div className="grid">
        {photos.map((photo, i) => (
          <button
            key={photo.id}
            type="button"
            className="tile"
            style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
            onClick={(e) => {
              lastTile.current = e.currentTarget;
              setOpen(i);
            }}
            aria-label={`Open “${photo.title}”`}
          >
            <div className="tile__media">
              <Image
                src={photo.src}
                alt={photo.title}
                width={photo.width}
                height={photo.height}
                sizes={SIZES}
                // First row is the LCP candidate: fetch it early, everything else lazily.
                preload={i < 2}
                loading={i < 6 ? "eager" : "lazy"}
                fetchPriority={i < 2 ? "high" : "auto"}
                loader={loaderFor(photo.src)}
                placeholder={photo.lqip ? "blur" : "empty"}
                blurDataURL={photo.lqip}
              />
            </div>
            <span className="tile__caption label" aria-hidden>
              <span>{photo.title}</span>
              <span>{String(i + 1).padStart(2, "0")}</span>
            </span>
          </button>
        ))}
      </div>

      {open !== null && <Lightbox photos={photos} index={open} onChange={setOpen} onClose={close} />}
    </section>
  );
}
