"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Opening } from "@/content/types";
import { OpeningCard } from "./OpeningCard";

const PAGE_SIZE = 5;

interface ClosedOpeningsProps {
  closed: Opening[];
  requiredFields: string[];
}

// Closed openings sit behind a disclosure and render PAGE_SIZE at a time as
// the visitor scrolls. The site is a static export, so the full list is
// already in the page data — this is progressive rendering, not a network
// fetch. The "Show more" button is the keyboard / no-IntersectionObserver
// fallback.
export function ClosedOpenings({ closed, requiredFields }: ClosedOpeningsProps) {
  const panelId = useId();
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const sentinel = useRef<HTMLDivElement>(null);
  const hasMore = visible < closed.length;

  useEffect(() => {
    const node = sentinel.current;
    if (!open || !hasMore || !node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible((count) => count + PAGE_SIZE);
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
    // `visible` re-arms the observer after each batch, so a sentinel that is
    // still on screen loads the next one.
  }, [open, hasMore, visible]);

  if (closed.length === 0) return null;

  return (
    <div className="mt-12 border-t border-gold-accent/40 pt-6">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="flex items-center gap-2 font-display text-lg text-gold-deep hover:underline hover:decoration-gold-accent hover:underline-offset-4"
      >
        <span aria-hidden="true" className={`inline-block transition-transform ${open ? "rotate-90" : ""}`}>
          ▸
        </span>
        Closed openings ({closed.length})
      </button>

      <div id={panelId} hidden={!open}>
        {open && (
          <>
            <ul className="mt-8 flex flex-col gap-10">
              {closed.slice(0, visible).map((opening) => (
                <li key={opening.id}>
                  <OpeningCard opening={opening} requiredFields={requiredFields} closed />
                </li>
              ))}
            </ul>
            {hasMore && (
              <div ref={sentinel} className="mt-8">
                <button
                  type="button"
                  onClick={() => setVisible((count) => count + PAGE_SIZE)}
                  className="text-sm text-gold-primary underline underline-offset-2"
                >
                  Show more
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
