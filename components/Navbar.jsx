"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import { brand, colors, nav } from "../brand";

/* ── Magnetic wrapper ──────────────────────────────────────── */
function Magnetic({ children, strength = 0.25 }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { damping: 20, stiffness: 180 });
  const sy = useSpring(y, { damping: 20, stiffness: 180 });

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy, display: "inline-block" }}
      onMouseMove={(e) => {
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* ── Desktop nav link with animated underline ──────────────── */
function NavLink({ href, label, scrolled }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      data-cursor="link"
      style={{ position: "relative" }}
      whileHover={{ y: -2 }}
      transition={{ type: "spring", damping: 20, stiffness: 300 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      <Link
        href={href}
        style={{
          fontFamily: "var(--font-heading)",
          fontWeight: 500,
          fontSize: "0.875rem",
          color: hovered
            ? scrolled
              ? colors.coral
              : "white"
            : scrolled
              ? "var(--dark)"
              : "rgba(255,255,255,0.9)",
          opacity: hovered ? 1 : 0.85,
          transition: "color 0.2s, opacity 0.2s",
        }}
      >
        {label}
      </Link>
      <motion.span
        style={{
          position: "absolute",
          bottom: "-2px",
          left: 0,
          right: 0,
          height: "1.5px",
          background: scrolled ? colors.coral : "white",
          borderRadius: "1px",
          originX: 0,
        }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
      />
    </motion.div>
  );
}

/* ── Navbar ─────────────────────────────────────────────────── */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      {/* ── Top nav bar ─────────────────────────────────────── */}
      <motion.nav
        animate={{
          background: scrolled ? "rgba(255,255,255,0.82)" : "rgba(255,255,255,0)",
          backdropFilter: scrolled ? "saturate(180%) blur(20px)" : "blur(0px)",
          WebkitBackdropFilter: scrolled ? "saturate(180%) blur(20px)" : "blur(0px)",
          borderBottom: scrolled
            ? "1px solid rgba(0,0,0,0.08)"
            : "1px solid rgba(0,0,0,0)",
        }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
        }}
      >
        <motion.div
          className="container"
          animate={{ height: scrolled ? "52px" : "64px" }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* ── Logo ──────────────────────────────────────── */}
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", damping: 20 }}
              style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
            >
              <motion.div
                whileHover={{ rotate: 12 }}
                transition={{ type: "spring", damping: 14, stiffness: 200 }}
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "8px",
                  background: `linear-gradient(135deg, ${colors.coral}, ${colors.golden})`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "16px",
                  boxShadow: "0 2px 8px rgba(255,107,74,0.3)",
                }}
              >
                ✈️
              </motion.div>
              <span
                style={{
                  fontFamily: "var(--font-heading)",
                  fontWeight: 800,
                  fontSize: "1.15rem",
                  color: scrolled ? "var(--dark)" : "var(--white)",
                  letterSpacing: "-0.02em",
                  transition: "color 0.3s ease",
                }}
              >
                {brand.name}
              </span>
            </motion.div>
          </Link>

          {/* ── Desktop Links ─────────────────────────────── */}
          <div
            className="hide-mobile"
            style={{ display: "flex", alignItems: "center", gap: "2.25rem" }}
          >
            {nav.map((n) => (
              <NavLink key={n.href} href={n.href} label={n.label} scrolled={scrolled} />
            ))}
          </div>

          {/* ── CTA Button ────────────────────────────────── */}
          <div
            className="hide-mobile"
            style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}
          >
            <Magnetic>
              <motion.a
                href={brand.appStore}
                className="btn"
                data-cursor="cta"
                data-cursor-text="Get it"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", damping: 15, stiffness: 300 }}
                style={{
                  padding: "0.5rem 1.25rem",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  background: scrolled ? "var(--dark)" : "rgba(255,255,255,0.15)",
                  color: "var(--white)",
                  backdropFilter: scrolled ? "none" : "blur(10px)",
                  border: scrolled ? "none" : "1px solid rgba(255,255,255,0.2)",
                  transition: "background 0.3s ease, border 0.3s ease",
                }}
              >
                Get the App
              </motion.a>
            </Magnetic>
          </div>

          {/* ── Mobile Hamburger ──────────────────────────── */}
          <motion.button
            className="hide-desktop"
            onClick={() => setMenuOpen(!menuOpen)}
            whileTap={{ scale: 0.9 }}
            style={{
              width: "32px",
              height: "32px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: menuOpen ? "0" : "5px",
              padding: 0,
              background: "none",
              border: "none",
              cursor: "pointer",
            }}
          >
            <motion.span
              animate={{
                rotate: menuOpen ? 45 : 0,
                y: menuOpen ? 0.5 : 0,
              }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              style={{
                display: "block",
                width: "20px",
                height: "1.5px",
                background: scrolled ? "var(--dark)" : "white",
                borderRadius: "2px",
              }}
            />
            <motion.span
              animate={{ opacity: menuOpen ? 0 : 1 }}
              transition={{ duration: 0.2 }}
              style={{
                display: "block",
                width: "20px",
                height: "1.5px",
                background: scrolled ? "var(--dark)" : "white",
                borderRadius: "2px",
              }}
            />
            <motion.span
              animate={{
                rotate: menuOpen ? -45 : 0,
                y: menuOpen ? -0.5 : 0,
              }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              style={{
                display: "block",
                width: "20px",
                height: "1.5px",
                background: scrolled ? "var(--dark)" : "white",
                borderRadius: "2px",
              }}
            />
          </motion.button>
        </motion.div>
      </motion.nav>

      {/* ── Mobile Menu Overlay ─────────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 999,
              background: "rgba(255,255,255,0.95)",
              backdropFilter: "blur(30px)",
              WebkitBackdropFilter: "blur(30px)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "2rem",
            }}
          >
            {nav.map((n, i) => (
              <motion.div
                key={n.href}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.1 + i * 0.06,
                  type: "spring",
                  damping: 20,
                  stiffness: 200,
                }}
              >
                <Link
                  href={n.href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontWeight: 700,
                    fontSize: "1.5rem",
                    color: "var(--dark)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {n.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.1 + nav.length * 0.06 + 0.06,
                type: "spring",
                damping: 20,
                stiffness: 200,
              }}
            >
              <a
                href={brand.appStore}
                onClick={() => setMenuOpen(false)}
                className="btn btn-dark"
                style={{
                  marginTop: "1rem",
                  fontSize: "1rem",
                  padding: "0.875rem 2.5rem",
                }}
              >
                Download Free
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
