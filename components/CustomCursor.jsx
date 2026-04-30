"use client";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { useEffect, useState, useCallback } from "react";

/*
  Custom animated cursor with:
  - Smooth spring-physics follow
  - Size changes on hover (links, buttons, images, cards)
  - Magnetic pull toward interactive elements
  - Text label on hover (shows element data-cursor-text)
  - Blend mode for contrast
  - Trail ring effect
*/
export default function CustomCursor() {
  const [mounted, setMounted] = useState(false);
  const [hoverType, setHoverType] = useState("default"); // default | link | card | image | cta
  const [cursorText, setCursorText] = useState("");
  const [isPressed, setIsPressed] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const trailX = useMotionValue(-100);
  const trailY = useMotionValue(-100);

  // Inner dot follows fast — smooth but responsive
  const springX = useSpring(cursorX, { damping: 35, stiffness: 350, mass: 0.3 });
  const springY = useSpring(cursorY, { damping: 35, stiffness: 350, mass: 0.3 });

  // Outer ring follows slower — silky trail effect
  const trailSpringX = useSpring(trailX, { damping: 25, stiffness: 120, mass: 0.6 });
  const trailSpringY = useSpring(trailY, { damping: 25, stiffness: 120, mass: 0.6 });

  const handleMouseMove = useCallback((e) => {
    cursorX.set(e.clientX);
    cursorY.set(e.clientY);
    trailX.set(e.clientX);
    trailY.set(e.clientY);
  }, [cursorX, cursorY, trailX, trailY]);

  useEffect(() => {
    setMounted(true);

    const onMouseMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      trailX.set(e.clientX);
      trailY.set(e.clientY);
    };

    const onMouseDown = () => setIsPressed(true);
    const onMouseUp = () => setIsPressed(false);

    // Detect hover targets
    const onMouseOver = (e) => {
      const el = e.target.closest("[data-cursor]") ||
                 e.target.closest("a") ||
                 e.target.closest("button") ||
                 e.target.closest("[data-cursor-text]");

      if (!el) {
        setHoverType("default");
        setCursorText("");
        return;
      }

      const type = el.getAttribute("data-cursor") ||
                   (el.tagName === "A" || el.tagName === "BUTTON" ? "link" : "default");
      setHoverType(type);
      setCursorText(el.getAttribute("data-cursor-text") || "");
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseover", onMouseOver);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseover", onMouseOver);
    };
  }, [cursorX, cursorY, trailX, trailY]);

  if (!mounted) return null;

  // Size configs per hover type
  const sizes = {
    default: { dot: 8, ring: 36 },
    link: { dot: 0, ring: 60 },
    card: { dot: 0, ring: 80 },
    image: { dot: 0, ring: 90 },
    cta: { dot: 0, ring: 70 },
    view: { dot: 0, ring: 80 },
    drag: { dot: 0, ring: 90 },
    explore: { dot: 0, ring: 85 },
  };

  const s = sizes[hoverType] || sizes.default;

  return (
    <>
      {/* Hide default cursor globally */}
      <style>{`
        * { cursor: none !important; }
        @media (max-width: 768px) {
          * { cursor: auto !important; }
        }
      `}</style>

      {/* Inner dot */}
      <motion.div
        className="cursor-dot"
        style={{
          position: "fixed",
          top: 0, left: 0,
          x: springX, y: springY,
          pointerEvents: "none",
          zIndex: 99999,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isPressed ? s.dot * 0.6 : s.dot,
          height: isPressed ? s.dot * 0.6 : s.dot,
          opacity: hoverType === "default" ? 1 : 0,
        }}
        transition={{ type: "spring", damping: 20, stiffness: 300 }}
      >
        <div style={{
          width: "100%", height: "100%", borderRadius: "50%",
          background: "white",
          mixBlendMode: "difference",
        }} />
      </motion.div>

      {/* Outer ring / hover state */}
      <motion.div
        className="cursor-ring"
        style={{
          position: "fixed",
          top: 0, left: 0,
          x: trailSpringX, y: trailSpringY,
          pointerEvents: "none",
          zIndex: 99998,
          translateX: "-50%",
          translateY: "-50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
        animate={{
          width: isPressed ? s.ring * 0.85 : s.ring,
          height: isPressed ? s.ring * 0.85 : s.ring,
          opacity: 1,
        }}
        transition={{ type: "spring", damping: 20, stiffness: 200 }}
      >
        <motion.div
          animate={{
            borderColor: hoverType === "default"
              ? "rgba(255,255,255,0.4)"
              : hoverType === "cta"
              ? "rgba(255,107,74,0.6)"
              : "rgba(255,255,255,0.15)",
            background: hoverType === "default"
              ? "transparent"
              : hoverType === "cta"
              ? "rgba(255,107,74,0.15)"
              : "rgba(255,255,255,0.06)",
            backdropFilter: hoverType === "default" ? "none" : "blur(4px)",
          }}
          transition={{ duration: 0.3 }}
          style={{
            width: "100%", height: "100%", borderRadius: "50%",
            border: "1.5px solid",
            mixBlendMode: hoverType === "default" ? "difference" : "normal",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}
        >
          {/* Text label inside cursor on hover */}
          <AnimatePresence>
            {cursorText && (
              <motion.span
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ type: "spring", damping: 20, stiffness: 300 }}
                style={{
                  fontSize: "0.65rem",
                  fontWeight: 700,
                  color: "white",
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  whiteSpace: "nowrap",
                  fontFamily: "var(--font-heading)",
                }}
              >
                {cursorText}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </>
  );
}
