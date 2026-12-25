"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface RibbonJourneyProps {
  variant: "hero-to-assembly" | "style-to-wall" | "closing-flourish";
  className?: string;
}

/**
 * Signature Ribbon Journey motif:
 * Lightweight silk satin SVG curve that connects major editorial transitions
 * without rendering an expensive full-page WebGL ribbon.
 */
export function RibbonJourney({ variant, className = "" }: RibbonJourneyProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const highlightRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    const path = pathRef.current;
    const highlight = highlightRef.current;
    if (!el || !path || !highlight) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const length = path.getTotalLength();
    if (prefersReduced) {
      path.style.strokeDasharray = "none";
      path.style.strokeDashoffset = "0";
      highlight.style.strokeDasharray = "none";
      highlight.style.strokeDashoffset = "0";
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    gsap.set([path, highlight], {
      strokeDasharray: length,
      strokeDashoffset: length,
    });

    const ctx = gsap.context(() => {
      gsap.to([path, highlight], {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          end: "bottom 28%",
          scrub: 0.7,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [variant]);

  const pathData =
    variant === "hero-to-assembly"
      ? "M -40 34 C 240 120, 440 -10, 720 68 C 980 140, 1210 24, 1480 92"
      : variant === "style-to-wall"
        ? "M -30 90 C 260 12, 540 148, 860 56 C 1100 -10, 1280 105, 1480 42"
        : "M -40 76 C 220 148, 490 8, 760 88 C 1020 162, 1260 18, 1480 78";

  const gradientId = `satin-ribbon-${variant}`;
  const sheenId = `satin-sheen-${variant}`;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none relative w-full overflow-hidden select-none ${className}`}
    >
      <svg
        viewBox="0 0 1440 160"
        fill="none"
        preserveAspectRatio="none"
        className="h-20 sm:h-24 md:h-28 w-full"
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C5D6E4" stopOpacity="0.15" />
            <stop offset="22%" stopColor="#B8CDE0" stopOpacity="0.88" />
            <stop offset="52%" stopColor="#D7E3EE" stopOpacity="0.96" />
            <stop offset="78%" stopColor="#B2C7DA" stopOpacity="0.86" />
            <stop offset="100%" stopColor="#C5D6E4" stopOpacity="0.18" />
          </linearGradient>
          <linearGradient id={sheenId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Soft silk shadow */}
        <path
          d={pathData}
          stroke="rgba(64, 52, 63, 0.08)"
          strokeWidth="15"
          strokeLinecap="round"
          transform="translate(0, 7)"
        />

        {/* Satin ribbon body */}
        <path
          ref={pathRef}
          d={pathData}
          stroke={`url(#${gradientId})`}
          strokeWidth="12"
          strokeLinecap="round"
        />

        {/* Fine satin silk highlight thread */}
        <path
          ref={highlightRef}
          d={pathData}
          stroke={`url(#${sheenId})`}
          strokeWidth="2.2"
          strokeLinecap="round"
          transform="translate(0, -2.5)"
        />
      </svg>
    </div>
  );
}
