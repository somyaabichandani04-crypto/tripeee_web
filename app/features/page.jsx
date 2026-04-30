"use client";
import Link from "next/link";
import { brand, colors } from "../../brand";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";
import { ScrollTextReveal, ClipReveal, ScaleReveal } from "../../components/TextReveal";

const smooth = { type: "spring", damping: 30, stiffness: 100, mass: 0.8 };
const slow = { duration: 1.2, ease: [0.16, 1, 0.3, 1] };

/* ── Magnetic Button ── */
function Magnetic({ children, strength = 0.3 }) {
  const ref = useRef(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { damping: 15, stiffness: 150 });
  const sy = useSpring(y, { damping: 15, stiffness: 150 });
  return (
    <motion.div ref={ref} style={{ x: sx, y: sy, display: "inline-block" }}
      onMouseMove={e => { const r = ref.current?.getBoundingClientRect(); if (!r) return; x.set((e.clientX - r.left - r.width/2) * strength); y.set((e.clientY - r.top - r.height/2) * strength); }}
      onMouseLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.div>
  );
}

/* ── 3D Tilt Card ── */
function TiltCard({ children, intensity = 10 }) {
  const ref = useRef(null);
  const rx = useMotionValue(0), ry = useMotionValue(0);
  const srx = useSpring(rx, { damping: 20, stiffness: 200 });
  const sry = useSpring(ry, { damping: 20, stiffness: 200 });
  return (
    <motion.div ref={ref} style={{ perspective: "1000px", rotateX: srx, rotateY: sry }}
      onMouseMove={e => { const r = ref.current?.getBoundingClientRect(); if (!r) return; ry.set(((e.clientX - r.left) / r.width - 0.5) * intensity); rx.set(-((e.clientY - r.top) / r.height - 0.5) * intensity); }}
      onMouseLeave={() => { rx.set(0); ry.set(0); }}>
      {children}
    </motion.div>
  );
}

/* ── Cursor Spotlight ── */
function Spotlight({ sectionRef, color = "rgba(255,107,74,0.04)" }) {
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { damping: 25, stiffness: 100 });
  const sy = useSpring(my, { damping: 25, stiffness: 100 });
  return (
    <motion.div
      onMouseMove={e => { const r = sectionRef.current?.getBoundingClientRect(); if (!r) return; mx.set(e.clientX - r.left); my.set(e.clientY - r.top); }}
      style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 1,
        background: useTransform([sx, sy], ([x, y]) => `radial-gradient(600px circle at ${x}px ${y}px, ${color}, transparent 50%)`) }}
    />
  );
}

function PageHero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0.2, 0]);

  return (
    <section ref={ref} style={{ minHeight: "70vh", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", background: "var(--dark)", position: "relative", overflow: "hidden" }}>
      <motion.div style={{ position: "absolute", inset: 0, y: imgY, opacity, backgroundImage: "url('https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1920&q=80')", backgroundSize: "cover", backgroundPosition: "center" }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center top, rgba(72,202,228,0.1), transparent 60%)" }} />
      <div className="container" style={{ position: "relative", zIndex: 1, paddingTop: "6rem" }}>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ ...slow, delay: 0.1 }}
          style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "0.8rem", color: colors.sky, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1rem" }}>Features</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ ...slow, delay: 0.2 }}
          style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 900, color: "white", marginBottom: "1.25rem", maxWidth: "700px", marginLeft: "auto", marginRight: "auto", lineHeight: 1.05 }}>
          Built for how <span style={{ fontStyle: "italic", background: "linear-gradient(135deg, #48CAE4, #06D6A0)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>real friends</span> plan trips.
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ ...slow, delay: 0.35 }}
          style={{ color: "rgba(255,255,255,0.55)", fontSize: "1.15rem", maxWidth: "520px", margin: "0 auto" }}>
          Every feature designed by talking to travelers who were sick of WhatsApp chaos and Excel splits.
        </motion.p>
      </div>
    </section>
  );
}

function FeatureDetail({ icon, title, desc, color, grad, points, img, flipped, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ ...slow, delay: 0.1 }}
      style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center", padding: "5rem 0", borderBottom: "1px solid var(--stone)", direction: flipped ? "rtl" : "ltr" }}
    >
      <div style={{ order: 1, direction: "ltr" }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ ...smooth, delay: 0.2 }}
          style={{ width: "56px", height: "56px", borderRadius: "16px", background: grad, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.75rem", marginBottom: "1.5rem", boxShadow: `0 8px 24px ${color}30` }}>{icon}</motion.div>
        <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "2rem", marginBottom: "1rem", color: colors.dark, letterSpacing: "-0.02em" }}>{title}</h2>
        <p style={{ color: colors.muted, fontSize: "1.05rem", lineHeight: 1.7, marginBottom: "1.75rem", maxWidth: "420px" }}>{desc}</p>
        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
          {points.map((p, i) => (
            <motion.li key={p} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ ...smooth, delay: 0.3 + i * 0.06 }}
              style={{ display: "flex", alignItems: "center", gap: "0.75rem", fontSize: "0.95rem" }}>
              <span style={{ width: "20px", height: "20px", borderRadius: "50%", background: `${color}18`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.65rem", color: color, fontWeight: 700, flexShrink: 0 }}>✓</span>
              {p}
            </motion.li>
          ))}
        </ul>
      </div>
      <div style={{ order: 2, direction: "ltr" }}>
        <TiltCard>
          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            data-cursor="image" data-cursor-text="View"
            style={{ borderRadius: "2rem", overflow: "hidden", height: "400px", boxShadow: `0 20px 60px ${color}20` }}>
            <img src={img} alt={title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </motion.div>
        </TiltCard>
      </div>
    </motion.div>
  );
}

export default function FeaturesPage() {
  const sectionRef = useRef(null);
  const detailedFeatures = [
    { icon: "🗳️", title: "Group Voting & Ideas", color: colors.sky, grad: "linear-gradient(135deg, #48CAE4, #0096C7)", desc: "No more one person making all the decisions. Everyone adds ideas and votes. The group decides together.", points: ["Add ideas with links, photos & notes", "Up/down voting with live results", "Pinned decisions visible to all", "Works on mobile and web"], img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80" },
    { icon: "💸", title: "Smart Expense Splitting", color: colors.mint, grad: "linear-gradient(135deg, #06D6A0, #0CB8A7)", desc: "Track every rupee without spreadsheets. Equal splits, custom amounts, percentage-based. Settle up with one screen.", points: ["Equal, custom & percentage splits", "Who-paid-what timeline", "One-tap settle up view", "Receipt photo uploads"], img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80", flipped: true },
    { icon: "💬", title: "Group Chat", color: colors.golden, grad: "linear-gradient(135deg, #FFBE0B, #FF9F1C)", desc: "Real-time messaging built for trip coordination. Share media, pin locations, reply to messages, and keep everyone in sync.", points: ["Real-time group messaging", "Photo & video sharing", "Location pin sharing", "Reply threads & reactions"], img: "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&q=80" },
    { icon: "🗺️", title: "Day-wise Itinerary", color: colors.coral, grad: "linear-gradient(135deg, #FF6B4A, #FF8E53)", desc: "Build day-by-day plans with time slots and map pins. Drag to reorder. Share instantly.", points: ["Day tabs with time slots", "Google Maps pins for every stop", "Drag-and-drop reordering", "PDF export available"], img: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80", flipped: true },
    { icon: "📊", title: "Quick Polls", color: colors.lilac, grad: "linear-gradient(135deg, #C77DFF, #7B2FBE)", desc: "Create instant polls for quick group decisions — restaurants, timings, activities. Real-time live results.", points: ["Multiple choice & yes/no polls", "Anonymous voting option", "Live result updates", "Deadline and reminder support"], img: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&q=80" },
    { icon: "📝", title: "Shared Notes", color: colors.rose, grad: "linear-gradient(135deg, #FF6EB4, #FF8C69)", desc: "Collaborative sticky notes for packing lists, booking references, emergency contacts, and trip reminders the whole group can edit.", points: ["Color-coded sticky notes", "Collaborative editing", "Pin important notes", "Checklists & to-do items"], img: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80", flipped: true },
  ];

  const moreFeatures = [
    { icon: "📸", title: "Trip Gallery", desc: "Shared photo album. Everyone uploads, auto-organized by day.", img: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=400&q=80" },
    { icon: "🏨", title: "Bookings Hub", desc: "Flights, hotels, activities — all confirmations in one place.", img: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&q=80" },
    { icon: "📍", title: "Location Sharing", desc: "Live locations, pin meeting spots, never lose anyone.", img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&q=80" },
    { icon: "🎤", title: "AI Trip Roast", desc: "Post-trip analysis that roasts your crew playfully.", img: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&q=80" },
    { icon: "🧠", title: "Personality Quiz", desc: "Travel persona quiz with shareable Instagram cards.", img: "https://images.unsplash.com/photo-1527631746610-bca00a040d60?w=400&q=80" },
    { icon: "🎒", title: "Packing AI", desc: "AI-powered packing lists with outfit suggestions.", img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80" },
  ];

  return (
    <>
      <PageHero />

      <section ref={sectionRef} style={{ background: "white", padding: "2rem 0 4rem", position: "relative" }}>
        <div className="container">
          {detailedFeatures.map((f, i) => <FeatureDetail key={f.title} {...f} index={i} />)}
        </div>
        <style>{`@media (max-width: 768px) { div[style*="1fr 1fr"] { grid-template-columns: 1fr !important; direction: ltr !important; } div[style*="1fr 1fr"] > div { direction: ltr !important; } }`}</style>
      </section>

      {/* More Features */}
      <section style={{ background: "#F5EDD8", padding: "6rem 0" }}>
        <div className="container">
          <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={slow}
            style={{ fontFamily: "var(--font-display)", fontSize: "2.5rem", fontWeight: 900, textAlign: "center", marginBottom: "3.5rem", color: colors.dark }}>
            And there&apos;s more.
          </motion.h2>
          <ScaleReveal>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem" }}>
              {moreFeatures.map((f, i) => (
                <motion.div key={f.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ ...smooth, delay: i * 0.08 }}>
                  <TiltCard intensity={8}>
                    <motion.div
                      whileHover={{ y: -6 }}
                      transition={smooth}
                      data-cursor="card" data-cursor-text={f.title}
                      style={{ borderRadius: "1.5rem", overflow: "hidden", position: "relative", height: "280px" }}>
                      <motion.img whileHover={{ scale: 1.08 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        src={f.img} alt={f.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0.2))" }} />
                      <div style={{ position: "absolute", bottom: "1.5rem", left: "1.5rem", right: "1.5rem" }}>
                        <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>{f.icon}</div>
                        <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, color: "white", fontSize: "1.1rem", marginBottom: "0.35rem" }}>{f.title}</h3>
                        <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.85rem", lineHeight: 1.55 }}>{f.desc}</p>
                      </div>
                    </motion.div>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </ScaleReveal>
          <style>{`@media (max-width: 768px) { div[style*="repeat(3"] { grid-template-columns: 1fr !important; } }`}</style>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "white", padding: "7rem 0", textAlign: "center" }}>
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={slow}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 900, marginBottom: "1rem", color: colors.dark }}>Ready to try it?</h2>
            <p style={{ color: colors.muted, marginBottom: "2rem", fontSize: "1.1rem" }}>Download free and plan your next trip in minutes.</p>
            <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
              <Magnetic><motion.a href={brand.appStore} data-cursor="cta" data-cursor-text="Download" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} className="btn btn-dark" style={{ fontSize: "1rem", padding: "0.875rem 2rem" }}>Download for iOS</motion.a></Magnetic>
              <Magnetic><motion.a href={brand.playStore} data-cursor="cta" data-cursor-text="Download" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} className="btn btn-outline" style={{ fontSize: "1rem", padding: "0.875rem 2rem" }}>Download for Android</motion.a></Magnetic>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
