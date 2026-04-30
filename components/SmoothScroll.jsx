"use client";
import { useEffect, useRef } from "react";
import Lenis from "lenis";

/*
  Lenis Smooth Scroll — the secret sauce behind premium sites.
  Makes scrolling feel buttery, cinematic, and fluid.
  Pairs perfectly with Framer Motion scroll-driven animations.
*/
export default function SmoothScroll({ children }) {
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,           // Scroll duration (higher = smoother)
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Smooth easeOutExpo
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.8,    // Slower wheel = more cinematic
      touchMultiplier: 1.5,
      infinite: false,
    });

    lenisRef.current = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
