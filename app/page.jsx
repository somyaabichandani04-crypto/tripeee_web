"use client";
import Link from "next/link";
import { brand, colors, features, testimonials } from "../brand";
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState, useCallback } from "react";
import { ScrollTextReveal, CharacterReveal, ClipReveal, ScaleReveal } from "../components/TextReveal";

/* ── Spring presets (tuned for cinematic smoothness) ── */
const smooth = { type: "spring", damping: 30, stiffness: 100, mass: 0.8 };
const bouncy = { type: "spring", damping: 15, stiffness: 150 };
const slow = { duration: 1.2, ease: [0.16, 1, 0.3, 1] };
const cinematic = { duration: 1.4, ease: [0.25, 0.1, 0.25, 1] };

/* ── Section wrapper — smooth fade-up on scroll ── */
function SectionReveal({ children, style = {}, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay }}
      style={style}
    >
      {children}
    </motion.div>
  );
}

/* ── Floating Glass Bubble ── */
function GlassBubble({ size = 80, x = "10%", y = "20%", delay = 0, color = "rgba(255,255,255,0.08)" }) {
  return (
    <motion.div
      animate={{
        y: [0, -20, 0, 15, 0],
        x: [0, 10, -8, 5, 0],
        scale: [1, 1.05, 0.97, 1.02, 1],
      }}
      transition={{ duration: 10 + delay * 2, repeat: Infinity, ease: "easeInOut", delay }}
      style={{
        position: "absolute", left: x, top: y, pointerEvents: "none",
        width: size, height: size, borderRadius: "50%",
        background: `radial-gradient(circle at 30% 30%, ${color}, transparent 70%)`,
        border: "1px solid rgba(255,255,255,0.06)",
        backdropFilter: "blur(2px)",
        boxShadow: `inset 0 0 20px rgba(255,255,255,0.03), 0 8px 32px rgba(0,0,0,0.1)`,
      }}
    />
  );
}

/* ── Cursor-following Spotlight ── */
function CursorSpotlight({ sectionRef, color = "rgba(255,107,74,0.06)", size = 600 }) {
  const spotX = useMotionValue(0);
  const spotY = useMotionValue(0);
  const smoothX = useSpring(spotX, { damping: 25, stiffness: 100 });
  const smoothY = useSpring(spotY, { damping: 25, stiffness: 100 });

  useEffect(() => {
    const handleMove = (e) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      spotX.set(e.clientX - rect.left);
      spotY.set(e.clientY - rect.top);
    };
    const el = sectionRef.current;
    if (el) el.addEventListener("mousemove", handleMove);
    return () => { if (el) el.removeEventListener("mousemove", handleMove); };
  }, [sectionRef, spotX, spotY]);

  return (
    <motion.div
      style={{
        position: "absolute", inset: 0, pointerEvents: "none", zIndex: 1,
        background: useTransform(
          [smoothX, smoothY],
          ([x, y]) => `radial-gradient(${size}px circle at ${x}px ${y}px, ${color}, transparent 50%)`
        ),
      }}
    />
  );
}

/* ── Magnetic Button — pulls toward cursor on hover ── */
function MagneticButton({ children, style = {}, strength = 0.35, ...props }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 15, stiffness: 150 });
  const springY = useSpring(y, { damping: 15, stiffness: 150 });

  const handleMouse = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * strength);
    y.set((e.clientY - cy) * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY, display: "inline-block", ...style }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/* ── 3D Tilt Card — perspective tilt on hover ── */
function TiltCard({ children, style = {}, intensity = 12, ...props }) {
  const ref = useRef(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, { damping: 20, stiffness: 200 });
  const springRotateY = useSpring(rotateY, { damping: 20, stiffness: 200 });

  const handleMouse = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = (e.clientX - rect.left) / rect.width - 0.5;
    const cy = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(cx * intensity);
    rotateX.set(-cy * intensity);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      style={{
        perspective: "1000px",
        transformStyle: "preserve-3d",
        rotateX: springRotateX,
        rotateY: springRotateY,
        ...style,
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/* ── Staggered letter animation for hero text ── */
function StaggerText({ text, style = {}, delay = 0 }) {
  return (
    <span style={{ display: "inline-flex", overflow: "hidden", ...style }}>
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{ y: "120%", opacity: 0, rotateX: 90 }}
          animate={{ y: "0%", opacity: 1, rotateX: 0 }}
          transition={{
            duration: 0.8,
            delay: delay + i * 0.035,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{
            display: "inline-block",
            whiteSpace: char === " " ? "pre" : "normal",
            transformOrigin: "bottom",
          }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

/* ══════════════════════════════════════════════════════════
   HERO — Full-screen destination slider (Raj's Coffee style)
   ══════════════════════════════════════════════════════════ */
function HeroSlider() {
  const heroRef = useRef(null);
  const slides = [
    {
      destination: "Goa",
      tagline: "Sun, sand, squad.",
      desc: "Beach parties, cliff diving, night markets — the ultimate weekend escape with your crew.",
      bg: "linear-gradient(135deg, #FF8E53 0%, #FE6B4A 40%, #FF5E3A 100%)",
      img: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=900&q=85",
      floatingImg: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=700&q=85",
      accent: "#FFBE0B",
      emoji: "🏖️",
    },
    {
      destination: "Manali",
      tagline: "Chill vibes, high altitude.",
      desc: "Snow-capped peaks, riverside bonfires, and the kind of silence that fixes everything.",
      bg: "linear-gradient(135deg, #1B3A5C 0%, #0D2A3A 40%, #0D1B2A 100%)",
      img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=900&q=85",
      floatingImg: "https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?w=700&q=85",
      accent: "#48CAE4",
      emoji: "🏔️",
    },
    {
      destination: "Dubai",
      tagline: "Bold, bougie, brilliant.",
      desc: "Desert safaris, skyline views, and brunch at 100 floors. Your crew deserves this.",
      bg: "linear-gradient(135deg, #1A0F00 0%, #3D2810 40%, #5C3D1A 100%)",
      img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=900&q=85",
      floatingImg: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=700&q=85",
      accent: "#FFBE0B",
      emoji: "🏙️",
    },
    {
      destination: "Bali",
      tagline: "Paradise, found.",
      desc: "Rice terraces, sacred temples, and sunsets that make you forget to check your phone.",
      bg: "linear-gradient(135deg, #064E3B 0%, #065F46 40%, #047857 100%)",
      img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900&q=85",
      floatingImg: "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=700&q=85",
      accent: "#06D6A0",
      emoji: "🌺",
    },
    {
      destination: "Kerala",
      tagline: "Slow, scenic, soulful.",
      desc: "Houseboats, backwaters, and the most peaceful group trip you'll ever take.",
      bg: "linear-gradient(135deg, #0F4C3A 0%, #1A6B4C 40%, #228B5B 100%)",
      img: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=900&q=85",
      floatingImg: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=700&q=85",
      accent: "#48CAE4",
      emoji: "🌴",
    },
  ];

  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const timerRef = useRef(null);

  const goTo = useCallback((idx) => {
    setDirection(idx > current ? 1 : -1);
    setCurrent(idx);
  }, [current]);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent(c => (c + 1) % slides.length);
  }, [slides.length]);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent(c => (c - 1 + slides.length) % slides.length);
  }, [slides.length]);

  // Auto-advance
  useEffect(() => {
    timerRef.current = setInterval(next, 5000);
    return () => clearInterval(timerRef.current);
  }, [next]);

  const resetTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(next, 5000);
  };

  const slide = slides[current];

  const slideVariants = {
    enter: (dir) => ({ opacity: 0, x: dir > 0 ? 80 : -80, scale: 0.95 }),
    center: { opacity: 1, x: 0, scale: 1 },
    exit: (dir) => ({ opacity: 0, x: dir > 0 ? -80 : 80, scale: 0.95 }),
  };

  const imageVariants = {
    enter: (dir) => ({ opacity: 0, x: dir > 0 ? 120 : -120, rotateY: dir > 0 ? 15 : -15, scale: 0.85 }),
    center: { opacity: 1, x: 0, rotateY: 0, scale: 1 },
    exit: (dir) => ({ opacity: 0, x: dir > 0 ? -120 : 120, rotateY: dir > 0 ? -15 : 15, scale: 0.85 }),
  };

  // Mouse parallax on floating image
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const imgX = useSpring(useTransform(mouseX, [-500, 500], [20, -20]), { damping: 30, stiffness: 100 });
  const imgY = useSpring(useTransform(mouseY, [-400, 400], [15, -15]), { damping: 30, stiffness: 100 });
  // Secondary parallax layer (slower, for bubbles/decorations)
  const paraX = useSpring(useTransform(mouseX, [-500, 500], [8, -8]), { damping: 40, stiffness: 60 });
  const paraY = useSpring(useTransform(mouseY, [-400, 400], [6, -6]), { damping: 40, stiffness: 60 });

  const handleMouse = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  return (
    <motion.section
      ref={heroRef}
      onMouseMove={handleMouse}
      style={{
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        cursor: "default",
      }}
    >
      {/* Cursor spotlight on hero */}
      <CursorSpotlight sectionRef={heroRef} color="rgba(255,255,255,0.04)" size={800} />

      {/* Animated background gradient */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`bg-${current}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            position: "absolute", inset: 0,
            background: slide.bg,
          }}
        />
      </AnimatePresence>

      {/* Background image (subtle, blurred) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`bgimg-${current}`}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 0.15, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          style={{
            position: "absolute", inset: "-5%",
            backgroundImage: `url('${slide.img}')`,
            backgroundSize: "cover", backgroundPosition: "center",
            filter: "blur(2px)",
          }}
        />
      </AnimatePresence>

      {/* Noise overlay */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.04, backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")", pointerEvents: "none" }} />

      {/* Vignette */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.4) 100%)", pointerEvents: "none" }} />

      {/* Floating glass bubbles — mouse-reactive parallax */}
      <motion.div style={{ x: paraX, y: paraY, position: "absolute", inset: 0, pointerEvents: "none" }}>
        <GlassBubble size={120} x="5%" y="15%" delay={0} color="rgba(255,107,74,0.08)" />
        <GlassBubble size={60} x="85%" y="10%" delay={1.5} color="rgba(72,202,228,0.1)" />
        <GlassBubble size={90} x="75%" y="70%" delay={3} color="rgba(199,125,255,0.08)" />
        <GlassBubble size={45} x="15%" y="75%" delay={2} color="rgba(255,190,11,0.1)" />
        <GlassBubble size={70} x="50%" y="5%" delay={4} color="rgba(6,214,160,0.08)" />
        <GlassBubble size={35} x="92%" y="45%" delay={1} color="rgba(255,110,180,0.1)" />
      </motion.div>

      {/* Floating decorative elements — travel items with parallax */}
      <motion.div style={{ x: paraX, y: paraY, position: "absolute", inset: 0, pointerEvents: "none" }}>
        <motion.div
          animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          style={{ position: "absolute", top: "12%", right: "8%", fontSize: "3rem", opacity: 0.15, filter: "blur(1px)" }}
        >✈️</motion.div>
        <motion.div
          animate={{ y: [0, 12, 0], rotate: [0, -8, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          style={{ position: "absolute", bottom: "18%", left: "5%", fontSize: "2.5rem", opacity: 0.12, filter: "blur(1px)" }}
        >🧳</motion.div>
        <motion.div
          animate={{ y: [0, -10, 0], x: [0, 8, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          style={{ position: "absolute", top: "60%", right: "15%", fontSize: "2rem", opacity: 0.1 }}
        >🗺️</motion.div>
      </motion.div>

      {/* Main content — two-column layout */}
      <div style={{
        position: "relative", zIndex: 2,
        width: "100%", maxWidth: "1300px", margin: "0 auto",
        padding: "8rem 2.5rem 4rem",
        display: "grid", gridTemplateColumns: "1fr 1fr",
        alignItems: "center", gap: "2rem",
        minHeight: "100vh",
      }}>
        {/* LEFT — Text content */}
        <div style={{ position: "relative", zIndex: 3 }}>
          {/* Category label */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={`cat-${current}`}
              custom={direction}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ ...smooth, delay: 0.05 }}
              style={{
                display: "inline-flex", alignItems: "center", gap: "0.5rem",
                marginBottom: "1.5rem",
              }}
            >
              <span style={{ fontSize: "1.2rem" }}>{slide.emoji}</span>
              <span style={{
                fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "0.8rem",
                color: slide.accent, letterSpacing: "0.15em", textTransform: "uppercase",
              }}>Popular Destination</span>
            </motion.div>
          </AnimatePresence>

          {/* Destination name — staggered letter animation */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.h1
              key={`title-${current}`}
              custom={direction}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, x: direction > 0 ? -80 : 80, scale: 0.95 }}
              transition={{ duration: 0.5 }}
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(4rem, 10vw, 8rem)",
                fontWeight: 900,
                color: "white",
                lineHeight: 0.95,
                letterSpacing: "-0.03em",
                marginBottom: "1rem",
                textShadow: "0 4px 30px rgba(0,0,0,0.3)",
                overflow: "hidden",
              }}
            >
              <StaggerText text={slide.destination} delay={0.1} />
            </motion.h1>
          </AnimatePresence>

          {/* Tagline — italic serif */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.p
              key={`tag-${current}`}
              custom={direction}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ ...smooth, delay: 0.1 }}
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
                fontWeight: 300,
                fontStyle: "italic",
                color: "rgba(255,255,255,0.8)",
                marginBottom: "1.25rem",
              }}
            >
              {slide.tagline}
            </motion.p>
          </AnimatePresence>

          {/* Description */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.p
              key={`desc-${current}`}
              custom={direction}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ ...smooth, delay: 0.15 }}
              style={{
                fontSize: "1.05rem",
                color: "rgba(255,255,255,0.55)",
                maxWidth: "440px",
                lineHeight: 1.7,
                marginBottom: "2.5rem",
              }}
            >
              {slide.desc}
            </motion.p>
          </AnimatePresence>

          {/* CTA buttons — magnetic */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...smooth, delay: 0.3 }}
            style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "3rem" }}
          >
            <MagneticButton strength={0.3}>
              <motion.a
                href={brand.appStore}
                data-cursor="cta"
                data-cursor-text="Download"
                whileHover={{ scale: 1.05, boxShadow: "0 8px 35px rgba(255,255,255,0.25)" }}
                whileTap={{ scale: 0.97 }}
                transition={smooth}
                style={{
                  display: "inline-flex", alignItems: "center", gap: "0.6rem",
                  background: "white", borderRadius: "14px", padding: "0.8rem 1.6rem",
                  textDecoration: "none", boxShadow: "0 4px 25px rgba(0,0,0,0.2)",
                }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="black"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                <div style={{ textAlign: "left" }}>
                  <div style={{ fontSize: "0.55rem", color: "#666", fontWeight: 500, lineHeight: 1, marginBottom: "2px" }}>Download on the</div>
                  <div style={{ fontSize: "1rem", color: "black", fontWeight: 700, lineHeight: 1, fontFamily: "var(--font-heading)" }}>App Store</div>
                </div>
              </motion.a>
            </MagneticButton>
            <MagneticButton strength={0.3}>
              <motion.a
                href={brand.playStore}
                data-cursor="cta"
                data-cursor-text="Download"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                transition={smooth}
                style={{
                  display: "inline-flex", alignItems: "center", gap: "0.6rem",
                  background: "rgba(255,255,255,0.1)", backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: "14px", padding: "0.8rem 1.6rem",
                  textDecoration: "none", color: "white",
                }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M3.609 1.814 13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92z" fill="#4285F4"/><path d="M17.297 8.472 14.62 10.2 13.792 12l.828 1.8 2.677 1.728.402.26 3.018-1.736c.862-.496.862-1.308 0-1.804l-3.018-1.736-.402-.04z" fill="#FBBC04"/><path d="m3.609 1.814 10.183 10.52L17.297 8.43 3.609 1.814z" fill="#34A853"/><path d="m3.609 22.186 13.688-6.614-3.505-3.572L3.61 22.186z" fill="#EA4335"/></svg>
                <div style={{ textAlign: "left" }}>
                  <div style={{ fontSize: "0.55rem", color: "rgba(255,255,255,0.6)", fontWeight: 500, lineHeight: 1, marginBottom: "2px" }}>GET IT ON</div>
                  <div style={{ fontSize: "1rem", color: "white", fontWeight: 700, lineHeight: 1, fontFamily: "var(--font-heading)" }}>Google Play</div>
                </div>
              </motion.a>
            </MagneticButton>
          </motion.div>

          {/* Slide navigation dots */}
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            {slides.map((s, i) => (
              <motion.button
                key={i}
                onClick={() => { goTo(i); resetTimer(); }}
                data-cursor="link"
                whileHover={{ scale: 1.2 }}
                animate={{
                  width: current === i ? 32 : 10,
                  background: current === i ? slide.accent : "rgba(255,255,255,0.3)",
                }}
                transition={{ ...smooth }}
                style={{
                  height: 10, borderRadius: 5, border: "none", cursor: "pointer",
                }}
              />
            ))}
            <span style={{ marginLeft: "0.75rem", fontFamily: "var(--font-heading)", fontSize: "0.75rem", color: "rgba(255,255,255,0.35)", fontWeight: 600 }}>
              {String(current + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* RIGHT — Large floating destination image */}
        <div style={{ position: "relative", display: "flex", justifyContent: "center", alignItems: "center" }}>
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={`img-${current}`}
              custom={direction}
              variants={imageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "spring", damping: 25, stiffness: 80, duration: 0.9 }}
              style={{
                x: imgX,
                y: imgY,
                perspective: "1000px",
              }}
            >
              <motion.img
                src={slide.floatingImg}
                alt={slide.destination}
                data-cursor="image"
                data-cursor-text="View"
                whileHover={{ scale: 1.03, rotateY: -3 }}
                transition={smooth}
                style={{
                  width: "100%",
                  maxWidth: "520px",
                  height: "auto",
                  maxHeight: "65vh",
                  objectFit: "cover",
                  borderRadius: "2rem",
                  boxShadow: `0 40px 80px rgba(0,0,0,0.4), 0 0 120px ${slide.accent}15`,
                }}
              />
              {/* Floating badge on image */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                style={{
                  position: "absolute", bottom: "-20px", left: "-20px",
                  background: "rgba(255,255,255,0.95)", backdropFilter: "blur(10px)",
                  borderRadius: "16px", padding: "0.85rem 1.2rem",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
                  display: "flex", alignItems: "center", gap: "0.5rem",
                }}
              >
                <span style={{ fontSize: "1.2rem" }}>{slide.emoji}</span>
                <div>
                  <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "0.85rem", color: "#1a1a1a" }}>{slide.destination}</div>
                  <div style={{ fontSize: "0.7rem", color: "#888" }}>Trending with groups</div>
                </div>
              </motion.div>
              {/* Stats badge */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                style={{
                  position: "absolute", top: "10%", right: "-30px",
                  background: slide.accent, borderRadius: "14px",
                  padding: "0.7rem 1rem", boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
                }}
              >
                <div style={{ fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: "1.1rem", color: "white" }}>4.9★</div>
                <div style={{ fontSize: "0.6rem", color: "rgba(255,255,255,0.8)", fontWeight: 500 }}>2,400+ reviews</div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Arrow navigation — magnetic */}
      <div style={{ position: "absolute", bottom: "2.5rem", right: "3rem", zIndex: 10, display: "flex", gap: "0.75rem" }}>
        <MagneticButton strength={0.4}>
          <motion.button
            whileHover={{ scale: 1.1, background: "rgba(255,255,255,0.2)" }}
            whileTap={{ scale: 0.9 }}
            onClick={() => { prev(); resetTimer(); }}
            data-cursor="link"
            style={{
              width: "48px", height: "48px", borderRadius: "50%",
              border: "1.5px solid rgba(255,255,255,0.3)", background: "rgba(255,255,255,0.08)",
              color: "white", fontSize: "1.2rem", display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", backdropFilter: "blur(8px)",
            }}
          >←</motion.button>
        </MagneticButton>
        <MagneticButton strength={0.4}>
          <motion.button
            whileHover={{ scale: 1.1, background: "rgba(255,255,255,0.2)" }}
            whileTap={{ scale: 0.9 }}
            onClick={() => { next(); resetTimer(); }}
            data-cursor="link"
            style={{
              width: "48px", height: "48px", borderRadius: "50%",
              border: "1.5px solid rgba(255,255,255,0.3)", background: "rgba(255,255,255,0.08)",
              color: "white", fontSize: "1.2rem", display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", backdropFilter: "blur(8px)",
            }}
          >→</motion.button>
        </MagneticButton>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        style={{ position: "absolute", bottom: "2.5rem", left: "50%", transform: "translateX(-50%)", zIndex: 5, textAlign: "center" }}
      >
        <div style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.3)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.5rem" }}>Scroll to explore</div>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{ width: "1px", height: "30px", background: "linear-gradient(to bottom, rgba(255,255,255,0.4), transparent)", margin: "0 auto" }}
        />
      </motion.div>

      <style>{`@media (max-width: 768px) {
        section > div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
        section > div > div:last-child { display: none !important; }
      }`}</style>
    </motion.section>
  );
}

/* ══════════════════════════════════════════════════════════
   SOCIAL PROOF — Smooth CSS Marquee
   ══════════════════════════════════════════════════════════ */
function SocialProof() {
  const items = ["✨ 10,000+ trips planned","💸 ₹2.3 Cr split between friends","🗳️ 48,000+ votes cast","📸 120,000+ trip photos shared","🤖 8,500+ AI roasts generated","💬 2M+ messages sent","⭐ 4.9 average rating","🏖️ Goa is #1 destination","🏔️ Manali is #2","✈️ Dubai is #3"];
  return (
    <div style={{ background: "#F5EDD8", padding: "1.25rem 0", overflow: "hidden", borderTop: "1px solid #E8DCC8", borderBottom: "1px solid #E8DCC8" }}>
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        style={{ display: "flex", gap: "2.5rem", width: "max-content" }}
      >
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <span key={i} style={{ fontFamily: "var(--font-heading)", fontSize: "0.85rem", fontWeight: 600, color: colors.muted, whiteSpace: "nowrap" }}>
            {item}<span style={{ margin: "0 1.25rem", opacity: 0.3 }}>·</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   "PLAN TOGETHER" — Parallax floating section with ScrollTextReveal
   ══════════════════════════════════════════════════════════ */
function PlanTogetherSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const y2 = useTransform(scrollYProgress, [0, 1], [60, -120]);
  const y3 = useTransform(scrollYProgress, [0, 1], [100, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section ref={ref} style={{
      minHeight: "100vh", position: "relative", overflow: "hidden",
      display: "flex", alignItems: "center", justifyContent: "center",
      background: "linear-gradient(180deg, #FFF8F0 0%, #F5EDD8 100%)",
    }}>
      {/* Floating travel images with parallax + 3D tilt on hover */}
      <motion.div style={{ y: y1, position: "absolute", top: "8%", left: "8%", opacity: 0.9 }}>
        <TiltCard intensity={15}>
          <motion.img
            whileHover={{ scale: 1.05 }}
            data-cursor="image"
            data-cursor-text="Travel"
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&q=80"
            alt=""
            style={{ width: "280px", height: "200px", objectFit: "cover", borderRadius: "1.5rem", boxShadow: "0 20px 50px rgba(0,0,0,0.12)" }}
          />
        </TiltCard>
      </motion.div>
      <motion.div style={{ y: y2, position: "absolute", top: "15%", right: "6%", opacity: 0.85 }}>
        <TiltCard intensity={15}>
          <motion.img
            whileHover={{ scale: 1.05 }}
            data-cursor="image"
            data-cursor-text="Squad"
            src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&q=80"
            alt=""
            style={{ width: "240px", height: "320px", objectFit: "cover", borderRadius: "1.5rem", boxShadow: "0 20px 50px rgba(0,0,0,0.12)" }}
          />
        </TiltCard>
      </motion.div>
      <motion.div style={{ y: y3, position: "absolute", bottom: "10%", left: "12%", opacity: 0.8 }}>
        <TiltCard intensity={15}>
          <motion.img
            whileHover={{ scale: 1.05 }}
            data-cursor="image"
            data-cursor-text="Explore"
            src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=400&q=80"
            alt=""
            style={{ width: "220px", height: "280px", objectFit: "cover", borderRadius: "1.5rem", boxShadow: "0 20px 50px rgba(0,0,0,0.12)" }}
          />
        </TiltCard>
      </motion.div>
      <motion.div style={{ y: y1, position: "absolute", bottom: "15%", right: "10%", opacity: 0.75 }}>
        <TiltCard intensity={15}>
          <motion.img
            whileHover={{ scale: 1.05 }}
            data-cursor="image"
            data-cursor-text="Vibe"
            src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&q=80"
            alt=""
            style={{ width: "200px", height: "160px", objectFit: "cover", borderRadius: "1.5rem", boxShadow: "0 20px 50px rgba(0,0,0,0.12)" }}
          />
        </TiltCard>
      </motion.div>

      {/* Center text — scroll-driven word-by-word reveal */}
      <motion.div style={{ opacity, position: "relative", zIndex: 2, textAlign: "center", padding: "2rem" }}>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...smooth }}
          style={{
            fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "0.8rem",
            color: colors.coral, letterSpacing: "0.15em", textTransform: "uppercase",
            marginBottom: "1rem",
          }}
        >Plan Together</motion.p>
        <h2 style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(3rem, 7vw, 6rem)",
          fontWeight: 900,
          fontStyle: "italic",
          color: colors.dark,
          lineHeight: 1,
          maxWidth: "700px",
          margin: "0 auto",
        }}>
          <ScrollTextReveal text="Every Trip Starts With Your Squad" style={{ justifyContent: "center" }} />
        </h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...smooth, delay: 0.2 }}
          style={{
            fontSize: "1.1rem", color: colors.muted, maxWidth: "500px",
            margin: "1.5rem auto 0", lineHeight: 1.7,
          }}
        >
          <ScrollTextReveal text="One app to vote on stays, split expenses, build itineraries, and chat — so you can stop coordinating and start vibing." style={{ justifyContent: "center" }} />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════
   FEATURES — 3D tilt cards with cursor interactions
   ══════════════════════════════════════════════════════════ */
function FeaturesShowcase() {
  const sectionRef = useRef(null);
  const feats = [
    {
      icon: "🗳️", title: "Group Voting",
      desc: "Suggest stays & activities. Everyone votes. Democracy wins.",
      img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80",
      color: colors.sky, bg: "#E8F6FC",
    },
    {
      icon: "💸", title: "Smart Expenses",
      desc: "Track, split, settle. Upload receipts. No more spreadsheets.",
      img: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=600&q=80",
      color: colors.mint, bg: "#E6FAF3",
    },
    {
      icon: "🗺️", title: "Trip Itinerary",
      desc: "Day-by-day plans with map pins and drag-to-reorder.",
      img: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&q=80",
      color: colors.coral, bg: "#FFF0EC",
    },
    {
      icon: "💬", title: "Group Chat",
      desc: "Real-time messaging, media sharing, and reply threads.",
      img: "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=600&q=80",
      color: colors.golden, bg: "#FFF8E0",
    },
    {
      icon: "📊", title: "Quick Polls",
      desc: "Instant polls for group decisions. Live results.",
      img: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=600&q=80",
      color: colors.lilac, bg: "#F3ECFF",
    },
    {
      icon: "🤖", title: "AI Trip Roast",
      desc: "Post-trip AI roast of your crew. Hilariously accurate.",
      img: "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=600&q=80",
      color: colors.rose, bg: "#FFE8F1",
    },
  ];

  return (
    <section ref={sectionRef} style={{ background: "white", padding: "8rem 0", position: "relative" }}>
      {/* Subtle cursor spotlight */}
      <CursorSpotlight sectionRef={sectionRef} color="rgba(255,107,74,0.03)" size={500} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem", position: "relative", zIndex: 2 }}>
        {/* Section header with CharacterReveal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={smooth}
          style={{ textAlign: "center", marginBottom: "5rem" }}
        >
          <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "0.8rem", color: colors.muted, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1rem" }}>Our Features</p>
          <CharacterReveal
            text="Discover What Makes Tripeee Special"
            as="h2"
            style={{
              fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
              fontWeight: 900, color: colors.dark, lineHeight: 1.05,
              textAlign: "center",
            }}
          />
          <p style={{ fontSize: "1.05rem", color: colors.muted, maxWidth: "480px", margin: "1.25rem auto 0", lineHeight: 1.7 }}>
            From bold travel planning to smooth expense splitting — find your perfect trip toolkit.
          </p>
        </motion.div>

        {/* Feature grid — 3D tilt cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }}>
          {feats.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...smooth, delay: i * 0.08 }}
            >
              <TiltCard intensity={10}>
                <motion.div
                  whileHover={{ y: -12, boxShadow: "0 25px 60px rgba(0,0,0,0.12)" }}
                  transition={smooth}
                  data-cursor="card"
                  data-cursor-text={f.title}
                  style={{
                    background: f.bg, borderRadius: "1.5rem", overflow: "hidden",
                    cursor: "default", height: "100%",
                  }}
                >
                  {/* Image area */}
                  <div style={{ height: "220px", position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", padding: "1.5rem" }}>
                    <motion.img
                      whileHover={{ scale: 1.08, rotate: 2 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      src={f.img}
                      alt={f.title}
                      style={{
                        width: "85%", height: "170px", objectFit: "cover",
                        borderRadius: "1rem",
                        boxShadow: `0 15px 40px ${f.color}30`,
                      }}
                    />
                    {/* Icon badge */}
                    <div style={{
                      position: "absolute", top: "1rem", right: "1rem",
                      width: "42px", height: "42px", borderRadius: "12px",
                      background: "white", display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "1.2rem", boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
                    }}>{f.icon}</div>
                  </div>
                  {/* Text */}
                  <div style={{ padding: "0 1.75rem 2rem" }}>
                    <h3 style={{
                      fontFamily: "var(--font-heading)", fontWeight: 700,
                      fontSize: "1.15rem", color: colors.dark, marginBottom: "0.4rem",
                      letterSpacing: "-0.02em",
                    }}>{f.title}</h3>
                    <p style={{ fontSize: "0.9rem", color: colors.muted, lineHeight: 1.6 }}>{f.desc}</p>
                  </div>
                </motion.div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...smooth, delay: 0.3 }}
          style={{ textAlign: "center", marginTop: "3.5rem" }}
        >
          <MagneticButton strength={0.3}>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Link href="/features" data-cursor="cta" data-cursor-text="More" style={{
                display: "inline-flex", alignItems: "center", gap: "0.5rem",
                padding: "0.85rem 2rem", borderRadius: "var(--radius-full)",
                border: "1.5px solid rgba(0,0,0,0.12)", color: colors.dark,
                fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "0.95rem",
                textDecoration: "none",
              }}>Explore All Features →</Link>
            </motion.div>
          </MagneticButton>
        </motion.div>
      </div>

      <style>{`@media (max-width: 768px) { div[style*="repeat(3, 1fr)"] { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════
   CINEMATIC — ClipReveal + CursorSpotlight (Pioneer Corn style)
   ══════════════════════════════════════════════════════════ */
function CinematicSection() {
  const ref = useRef(null);
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.95]);
  const textY = useTransform(scrollYProgress, [0, 0.5], [60, 0]);

  return (
    <section ref={(el) => { ref.current = el; sectionRef.current = el; }} style={{
      padding: "0", position: "relative", overflow: "hidden",
      background: colors.dark,
    }}>
      <ClipReveal style={{ minHeight: "80vh", display: "flex", alignItems: "center", position: "relative" }}>
        {/* Cursor-following spotlight */}
        <CursorSpotlight sectionRef={sectionRef} color="rgba(255,190,11,0.06)" size={700} />

        {/* Parallax background image */}
        <motion.div
          style={{
            scale,
            position: "absolute", inset: 0,
            backgroundImage: "url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&q=80')",
            backgroundSize: "cover", backgroundPosition: "center",
            opacity: 0.35,
          }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.7) 100%)" }} />

        {/* Floating glass bubbles */}
        <GlassBubble size={100} x="80%" y="20%" delay={0} color="rgba(255,190,11,0.06)" />
        <GlassBubble size={60} x="10%" y="30%" delay={2} color="rgba(72,202,228,0.06)" />
        <GlassBubble size={40} x="65%" y="75%" delay={1} color="rgba(255,107,74,0.06)" />

        <motion.div style={{ y: textY, width: "100%" }}>
          <div style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "8rem 2rem", maxWidth: "800px", margin: "0 auto" }}>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={smooth}
              style={{
                fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "0.8rem",
                color: colors.golden, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1rem",
              }}
            >How It Works</motion.p>

            {/* CharacterReveal heading */}
            <CharacterReveal
              text="Perfect Trip, Every Time"
              as="h2"
              style={{
                fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem, 6vw, 5rem)",
                fontWeight: 900, fontStyle: "italic", color: "white", lineHeight: 1.05,
                marginBottom: "1.5rem",
              }}
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...smooth, delay: 0.2 }}
              style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.5)", maxWidth: "520px", margin: "0 auto 3rem", lineHeight: 1.7 }}
            >
              Create a trip. Invite your crew. Watch as votes, expenses, and plans come together effortlessly — delivering the perfect group travel experience straight to your crew.
            </motion.p>

            {/* 3 steps with hover interactions */}
            <div style={{ display: "flex", justifyContent: "center", gap: "3rem", flexWrap: "wrap" }}>
              {[
                { n: "01", title: "Create", desc: "Name your trip, set dates, share the invite link." },
                { n: "02", title: "Plan", desc: "Vote on stays, build the itinerary, create polls." },
                { n: "03", title: "Vibe", desc: "Track expenses, share photos, get your AI roast." },
              ].map((step, i) => (
                <motion.div
                  key={step.n}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ ...smooth, delay: 0.3 + i * 0.12 }}
                  data-cursor="card"
                  data-cursor-text={step.title}
                >
                  <motion.div
                    whileHover={{ y: -8, scale: 1.05 }}
                    transition={smooth}
                    style={{
                      textAlign: "center", maxWidth: "200px",
                      padding: "1.5rem", borderRadius: "1.25rem",
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.06)",
                      backdropFilter: "blur(4px)",
                    }}
                  >
                    <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "3rem", color: "rgba(255,255,255,0.08)", lineHeight: 1 }}>{step.n}</div>
                    <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, color: "white", fontSize: "1.1rem", marginTop: "-0.5rem", marginBottom: "0.35rem" }}>{step.title}</h3>
                    <p style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.4)", lineHeight: 1.55 }}>{step.desc}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </ClipReveal>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════
   TESTIMONIALS — "What Travelers Say" with 3D tilt
   ══════════════════════════════════════════════════════════ */
function TestimonialsSection() {
  return (
    <section style={{ background: "#FFF8F0", padding: "8rem 0" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={smooth}
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
          <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "0.8rem", color: colors.muted, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1rem" }}>What Travelers Say</p>
          <h2 style={{
            fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem, 5vw, 4rem)",
            fontWeight: 900, fontStyle: "italic", color: colors.dark, lineHeight: 1.05,
          }}>
            <ScrollTextReveal text="Loved by 50,000+ Happy Travelers" style={{ justifyContent: "center" }} />
          </h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1.25rem" }}>
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...smooth, delay: i * 0.1 }}
            >
              <TiltCard intensity={8}>
                <motion.div
                  whileHover={{ y: -8, boxShadow: "0 20px 50px rgba(0,0,0,0.1)" }}
                  transition={smooth}
                  data-cursor="card"
                  data-cursor-text="Read"
                  style={{
                    background: "white", borderRadius: "1.25rem", padding: "2rem",
                    height: "100%", display: "flex", flexDirection: "column",
                    boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                  }}
                >
                  <div style={{ marginBottom: "1rem", color: colors.golden, fontSize: "0.85rem", letterSpacing: "2px" }}>★★★★★</div>
                  <p style={{ color: colors.dark, fontSize: "0.92rem", lineHeight: 1.65, flex: 1, marginBottom: "1.5rem" }}>
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    <div style={{
                      width: "40px", height: "40px", borderRadius: "50%",
                      background: `linear-gradient(135deg, ${t.color}, ${t.color}88)`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: "0.75rem", color: "white",
                    }}>{t.avatar}</div>
                    <div>
                      <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "0.85rem", color: colors.dark }}>{t.name}</div>
                      <div style={{ fontSize: "0.75rem", color: colors.muted }}>{t.trip}</div>
                    </div>
                  </div>
                </motion.div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 1024px) { div[style*="repeat(4, 1fr)"] { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 640px) { div[style*="repeat(4, 1fr)"] { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════
   DESTINATIONS — ScaleReveal + cursor interactions
   ══════════════════════════════════════════════════════════ */
function DestinationsSection() {
  const destinations = [
    { name: "Goa", emoji: "🏖️", img: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&q=80", trips: "3,200+" },
    { name: "Manali", emoji: "🏔️", img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600&q=80", trips: "2,100+" },
    { name: "Dubai", emoji: "🏙️", img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80", trips: "1,800+" },
    { name: "Kerala", emoji: "🌴", img: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600&q=80", trips: "1,500+" },
    { name: "Rajasthan", emoji: "🏛️", img: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600&q=80", trips: "1,200+" },
    { name: "Bali", emoji: "🌺", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80", trips: "980+" },
  ];

  return (
    <section style={{ background: "white", padding: "8rem 0" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={smooth}
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
          <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "0.8rem", color: colors.muted, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1rem" }}>Trending Destinations</p>
          <CharacterReveal
            text="Where Will Your Squad Go?"
            as="h2"
            style={{
              fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem, 5vw, 4rem)",
              fontWeight: 900, color: colors.dark, lineHeight: 1.05,
              textAlign: "center",
            }}
          />
        </motion.div>

        <ScaleReveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.25rem" }}>
            {destinations.map((d, i) => (
              <motion.div
                key={d.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ ...smooth, delay: i * 0.08 }}
              >
                <TiltCard intensity={8}>
                  <motion.div
                    whileHover={{ y: -8, scale: 1.02 }}
                    transition={smooth}
                    data-cursor="view"
                    data-cursor-text="Explore"
                    style={{
                      borderRadius: "1.25rem", overflow: "hidden", position: "relative",
                      height: i === 0 || i === 5 ? "340px" : "280px", cursor: "pointer",
                    }}
                  >
                    <motion.img
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      src={d.img}
                      alt={d.name}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.75), transparent 50%)" }} />
                    <div style={{ position: "absolute", bottom: "1.5rem", left: "1.5rem", right: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                        <span style={{ fontSize: "1.5rem" }}>{d.emoji}</span>
                        <span style={{ fontFamily: "var(--font-heading)", fontWeight: 700, color: "white", fontSize: "1.3rem" }}>{d.name}</span>
                      </div>
                      <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.6)", fontWeight: 500 }}>{d.trips} trips</span>
                    </div>
                  </motion.div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </ScaleReveal>
      </div>
      <style>{`
        @media (max-width: 768px) { div[style*="repeat(3, 1fr)"] { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 480px) { div[style*="repeat(3, 1fr)"] { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════
   CTA — Big brand footer with CursorSpotlight + magnetic buttons
   ══════════════════════════════════════════════════════════ */
function CTASection() {
  const ref = useRef(null);
  const ctaRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  // Giant text scroll animation
  const textScale = useTransform(scrollYProgress, [0.5, 1], [0.8, 1]);
  const textOpacity = useTransform(scrollYProgress, [0.5, 0.7], [0, 0.08]);

  return (
    <section ref={(el) => { ref.current = el; ctaRef.current = el; }} style={{ position: "relative", overflow: "hidden", background: colors.dark, padding: "10rem 0 6rem" }}>
      {/* Cursor spotlight */}
      <CursorSpotlight sectionRef={ctaRef} color="rgba(255,107,74,0.08)" size={700} />

      <motion.div style={{
        position: "absolute", inset: "-10%",
        backgroundImage: "url('https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=1920&q=80')",
        backgroundSize: "cover", backgroundPosition: "center", opacity: 0.08, y: bgY,
      }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, rgba(255,107,74,0.08), transparent 60%)" }} />

      {/* Floating glass bubbles */}
      <GlassBubble size={80} x="15%" y="20%" delay={0} color="rgba(255,107,74,0.05)" />
      <GlassBubble size={50} x="80%" y="30%" delay={2} color="rgba(255,190,11,0.05)" />
      <GlassBubble size={65} x="70%" y="70%" delay={1} color="rgba(72,202,228,0.05)" />

      <div style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "0 2rem" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={smooth}
        >
          <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "0.8rem", color: "rgba(255,255,255,0.35)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1.5rem" }}>Start Your Journey</p>

          <CharacterReveal
            text="Stop Planning in Chaos."
            as="h2"
            style={{
              fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem, 6vw, 5rem)",
              fontWeight: 900, fontStyle: "italic", color: "white", lineHeight: 1.05,
              maxWidth: "700px", margin: "0 auto 0.5rem",
            }}
          />
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...smooth, delay: 0.3 }}
            style={{
              fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem, 6vw, 5rem)",
              fontWeight: 900, fontStyle: "italic", color: "white", lineHeight: 1.05,
              maxWidth: "700px", margin: "0 auto 1.5rem",
            }}
          >
            Start Vibing With <span style={{
              background: "linear-gradient(135deg, #FF6B4A, #FFBE0B)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>Tripeee.</span>
          </motion.h2>

          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "1.05rem", maxWidth: "440px", margin: "0 auto 3rem", lineHeight: 1.65 }}>
            Your crew is already waiting. Download takes 10 seconds.
          </p>

          {/* Magnetic CTA buttons */}
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap", marginBottom: "1.5rem" }}>
            <MagneticButton strength={0.35}>
              <motion.a
                href={brand.appStore}
                data-cursor="cta"
                data-cursor-text="Download"
                whileHover={{ scale: 1.05, boxShadow: "0 8px 35px rgba(255,255,255,0.25)" }}
                whileTap={{ scale: 0.97 }}
                style={{
                  display: "inline-flex", alignItems: "center", gap: "0.6rem",
                  background: "white", borderRadius: "14px", padding: "0.85rem 1.75rem",
                  textDecoration: "none", boxShadow: "0 4px 25px rgba(255,255,255,0.15)",
                }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="black"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                <div style={{ textAlign: "left" }}>
                  <div style={{ fontSize: "0.55rem", color: "#666", fontWeight: 500, lineHeight: 1, marginBottom: "2px" }}>Download on the</div>
                  <div style={{ fontSize: "1.1rem", color: "black", fontWeight: 700, lineHeight: 1, fontFamily: "var(--font-heading)" }}>App Store</div>
                </div>
              </motion.a>
            </MagneticButton>
            <MagneticButton strength={0.35}>
              <motion.a
                href={brand.playStore}
                data-cursor="cta"
                data-cursor-text="Download"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  display: "inline-flex", alignItems: "center", gap: "0.6rem",
                  background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: "14px", padding: "0.85rem 1.75rem",
                  textDecoration: "none", color: "white", backdropFilter: "blur(8px)",
                }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M3.609 1.814 13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92z" fill="#4285F4"/><path d="M17.297 8.472 14.62 10.2 13.792 12l.828 1.8 2.677 1.728.402.26 3.018-1.736c.862-.496.862-1.308 0-1.804l-3.018-1.736-.402-.04z" fill="#FBBC04"/><path d="m3.609 1.814 10.183 10.52L17.297 8.43 3.609 1.814z" fill="#34A853"/><path d="m3.609 22.186 13.688-6.614-3.505-3.572L3.61 22.186z" fill="#EA4335"/></svg>
                <div style={{ textAlign: "left" }}>
                  <div style={{ fontSize: "0.55rem", color: "rgba(255,255,255,0.6)", fontWeight: 500, lineHeight: 1, marginBottom: "2px" }}>GET IT ON</div>
                  <div style={{ fontSize: "1.1rem", color: "white", fontWeight: 700, lineHeight: 1, fontFamily: "var(--font-heading)" }}>Google Play</div>
                </div>
              </motion.a>
            </MagneticButton>
          </div>
          <p style={{ color: "rgba(255,255,255,0.25)", fontSize: "0.85rem" }}>
            Free forever · No credit card · 4.9★ from 2,400+ reviews
          </p>
        </motion.div>

        {/* Giant brand text — scroll-animated scale */}
        <motion.div
          style={{ marginTop: "8rem", overflow: "hidden", scale: textScale }}
        >
          <motion.h2
            style={{ opacity: textOpacity }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3 }}
          >
            <span style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(5rem, 15vw, 14rem)",
              fontWeight: 900,
              color: "transparent",
              WebkitTextStroke: "1.5px rgba(255,255,255,0.08)",
              lineHeight: 0.85,
              letterSpacing: "-0.04em",
              userSelect: "none",
              display: "block",
            }}>TRIPEEE</span>
          </motion.h2>
        </motion.div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════
   PAGE EXPORT
   ══════════════════════════════════════════════════════════ */
export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <SocialProof />
      <PlanTogetherSection />
      <FeaturesShowcase />
      <CinematicSection />
      <TestimonialsSection />
      <DestinationsSection />
      <CTASection />
    </>
  );
}
