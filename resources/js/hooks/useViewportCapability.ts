"use client";

import { useEffect, useState, RefObject } from "react";

export interface ViewportCapability {
  isMobile: boolean;
  prefersReducedMotion: boolean;
  webglSupported: boolean;
  isCoarsePointer: boolean;
  mounted: boolean;
}

function detectWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false });
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function useViewportCapability(): ViewportCapability {
  const [state, setState] = useState<ViewportCapability>({
    isMobile: false,
    prefersReducedMotion: false,
    webglSupported: true,
    isCoarsePointer: false,
    mounted: false,
  });

  useEffect(() => {
    const mobileMq = window.matchMedia("(max-width: 767px)");
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerMq = window.matchMedia("(pointer: coarse)");
    const webgl = detectWebGL();

    const update = () => {
      setState({
        isMobile: mobileMq.matches,
        prefersReducedMotion: motionMq.matches,
        webglSupported: webgl,
        isCoarsePointer: pointerMq.matches,
        mounted: true,
      });
    };

    update();
    mobileMq.addEventListener("change", update);
    motionMq.addEventListener("change", update);
    pointerMq.addEventListener("change", update);

    return () => {
      mobileMq.removeEventListener("change", update);
      motionMq.removeEventListener("change", update);
      pointerMq.removeEventListener("change", update);
    };
  }, []);

  return state;
}

export function useInViewport(
  ref: RefObject<HTMLElement | null>,
  rootMargin = "200px 0px"
): boolean {
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin, threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return inView;
}
