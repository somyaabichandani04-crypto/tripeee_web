"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { brand, colors } from "../../brand";
import { ScrollTextReveal, CharacterReveal, ClipReveal, ScaleReveal } from "../../components/TextReveal";

/* ── spring / easing presets ── */
const smooth = { type: "spring", damping: 30, stiffness: 100, mass: 0.8 };
const bouncy = { type: "spring", damping: 15, stiffness: 150 };
const slow = { duration: 1.2, ease: [0.16, 1, 0.3, 1] };
const cinematic = { duration: 1.4, ease: [0.25, 0.1, 0.25, 1] };

/* ── data ── */
const steps = [
  { n: "01", icon: "✈️", color: colors.coral, title: "Create your trip", desc: "Name your trip, set destination, dates, and budget. Tripeee generates a shareable invite link your crew can join with one tap.", details: ["Pick a fun trip name", "Set destination, dates & budget", "Share invite via WhatsApp or SMS", "Friends join instantly via OTP"], time: "2 minutes", img: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80" },
  { n: "02", icon: "💡", color: colors.golden, title: "Add ideas & vote", desc: "Everyone adds suggestions — hotels, activities, restaurants. The whole group votes. Live results update in real-time.", details: ["Add ideas with photos & links", "Everyone votes — anonymous option too", "Sort by votes to see the winner", "Pin decisions and move forward"], time: "10 minutes", img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80" },
  { n: "03", icon: "🗺️", color: colors.sky, title: "Build the itinerary", desc: "Create a day-by-day plan with time slots, map pins, and drag-to-reorder. Everyone sees updates live.", details: ["Day tabs for each day", "Time slots and map locations", "Drag-and-drop reordering", "Shared with the whole group"], time: "20 minutes", img: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80" },
  { n: "04", icon: "💬", color: colors.mint, title: "Chat, poll & share", desc: "Use group chat to coordinate in real-time. Create polls for quick decisions. Share photos to the trip gallery. Add notes everyone can see.", details: ["Real-time group chat", "Instant polls for decisions", "Shared photo gallery", "Collaborative trip notes"], time: "Throughout the trip", img: "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&q=80" },
  { n: "05", icon: "💸", color: colors.coral, title: "Log expenses as you go", desc: "Whoever pays logs the expense. Choose equal split, custom amounts, or percentage. Running total always visible.", details: ["Log expenses in seconds", "Auto equal split or custom", "Attach receipt photos", "Running balance for everyone"], time: "30 seconds each", img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80" },
  { n: "06", icon: "🎉", color: colors.lilac, title: "Settle up & get roasted", desc: "After the trip, see exactly who owes who. Then unlock the AI Trip Roast — a funny summary that calls everyone out.", details: ["Clean settle-up summary", "Mark payments as settled", "AI Roast based on real data", "Share your travel personality card"], time: "5 fun minutes", img: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80" },
];

const faqs = [
  { q: "Do my friends need to download the app?", a: "Yes, for the full experience. But we send them a link — they can preview and join via OTP in under 60 seconds." },
  { q: "Does it work for international trips?", a: "Absolutely. Tripeee supports any currency. Set yours at trip creation." },
  { q: "Can I export the itinerary or expense report?", a: "Basic export is free. Pro plan includes full PDF export of itinerary and expenses." },
  { q: "Is the AI Roast actually funny?", a: "We asked 100 users. 94 said yes. 6 said it was too accurate. We call that a win." },
];

/* ── inline helper components ── */
function Magnetic({ children, strength = 0.3 }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { damping: 20, stiffness: 180 });
  const sy = useSpring(y, { damping: 20, stiffness: 180 });
  return (
    <motion.div ref={ref} style={{ x: sx, y: sy, display: "inline-block" }}
      onMouseMove={e => { const r = ref.current.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * strength); y.set((e.clientY - r.top - r.height / 2) * strength); }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      data-cursor="cta" data-cursor-text="Click">{children}</motion.div>
  );
}

function TiltCard({ children, style = {}, className = "" }) {
  const ref = useRef(null);
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const sRX = useSpring(rotX, { damping: 20, stiffness: 180 });
  const sRY = useSpring(rotY, { damping: 20, stiffness: 180 });
  return (
    <motion.div ref={ref} className={className} style={{ ...style, rotateX: sRX, rotateY: sRY, transformPerspective: 800, transformStyle: "preserve-3d" }}
      onMouseMove={e => { const r = ref.current.getBoundingClientRect(); rotX.set(((e.clientY - r.top) / r.height - 0.5) * -12); rotY.set(((e.clientX - r.left) / r.width - 0.5) * 12); }}
      onMouseLeave={() => { rotX.set(0); rotY.set(0); }}
      data-cursor="card" data-cursor-text="View">{children}</motion.div>
  );
}

function Spotlight({ children, style = {} }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  return (
    <div ref={ref} style={{ position: "relative", ...style }}
      onMouseMove={e => { const r = ref.current.getBoundingClientRect(); setPos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 }); }}>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(600px circle at ${pos.x}% ${pos.y}%, rgba(255,107,74,0.06), transparent 60%)`, pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
}

/* ── page ── */
export default function HowItWorksPage() {
  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroBgY = useTransform(heroScroll, [0, 1], ["0%", "30%"]);

  return (
    <>
      {/* ─── HERO ─── */}
      <section ref={heroRef} style={{ minHeight: "70vh", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", background: "var(--dark)", position: "relative", overflow: "hidden" }}>
        <motion.div style={{ position: "absolute", inset: 0, backgroundImage: "url('https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?w=1920&q=80')", backgroundSize: "cover", backgroundPosition: "center", opacity: 0.15, y: heroBgY }} />
        <div className="container" style={{ position: "relative", zIndex: 1, paddingTop: "6rem" }}>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...cinematic, delay: 0.2 }}
            style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "0.85rem", color: colors.mint, letterSpacing: "0.03em", textTransform: "uppercase", marginBottom: "1rem" }}
          >
            How it works
          </motion.p>
          <motion.h1
            className="display"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...cinematic, delay: 0.4 }}
            style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", color: "white", marginBottom: "1.25rem", maxWidth: "750px", marginLeft: "auto", marginRight: "auto" }}
          >
            From &quot;where should we go?&quot; to <span className="gradient-text">epic trip in 6 steps.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...cinematic, delay: 0.6 }}
            style={{ color: "rgba(255,255,255,0.55)", fontSize: "1.15rem", maxWidth: "480px", margin: "0 auto 2rem" }}
          >
            Most groups are fully set up in under 10 minutes.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...cinematic, delay: 0.8 }}
          >
            <Magnetic>
              <a href={brand.appStore} className="btn" style={{ background: "white", color: "var(--dark)", fontWeight: 700, padding: "0.875rem 2rem" }} data-cursor="cta" data-cursor-text="Click">Start Planning Free →</a>
            </Magnetic>
          </motion.div>
        </div>
      </section>

      {/* ─── STEPS ─── */}
      <section style={{ background: "white", padding: "6rem 0" }}>
        <div className="container">
          {steps.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ ...smooth, delay: 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center", padding: "4rem 0", borderBottom: i < steps.length - 1 ? "1px solid var(--stone)" : "none" }}>
                <div style={{ order: i % 2 === 0 ? 1 : 2 }}>
                  <motion.div
                    initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ ...smooth, delay: 0.15 }}
                    viewport={{ once: true }}
                    style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}
                  >
                    <span style={{ fontFamily: "var(--font-heading)", fontWeight: 900, fontSize: "4rem", color: "var(--stone)", lineHeight: 1, letterSpacing: "-0.04em" }}>{step.n}</span>
                    <motion.div
                      whileHover={{ scale: 1.15, rotate: 8 }}
                      transition={bouncy}
                      style={{ width: "48px", height: "48px", borderRadius: "14px", background: `linear-gradient(135deg, ${step.color}, ${step.color}88)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.25rem", boxShadow: `0 4px 16px ${step.color}30` }}
                    >
                      {step.icon}
                    </motion.div>
                  </motion.div>
                  <motion.h2
                    className="heading"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ ...smooth, delay: 0.2 }}
                    viewport={{ once: true }}
                    style={{ fontSize: "1.75rem", marginBottom: "0.75rem" }}
                  >
                    {step.title}
                  </motion.h2>
                  <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ ...smooth, delay: 0.25 }}
                    viewport={{ once: true }}
                    style={{ color: "var(--muted)", lineHeight: 1.7, fontSize: "1rem", marginBottom: "1.5rem", maxWidth: "400px" }}
                  >
                    {step.desc}
                  </motion.p>
                  <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1.25rem" }}>
                    {step.details.map((d, idx) => (
                      <motion.li
                        key={d}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ ...smooth, delay: 0.2 + idx * 0.08 }}
                        viewport={{ once: true }}
                        style={{ display: "flex", alignItems: "center", gap: "0.6rem", fontSize: "0.92rem" }}
                      >
                        <span style={{ color: step.color, fontSize: "0.7rem" }}>●</span>{d}
                      </motion.li>
                    ))}
                  </ul>
                  <motion.span
                    className="tag"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ ...bouncy, delay: 0.4 }}
                    viewport={{ once: true }}
                    style={{ background: `${step.color}12`, color: step.color, fontWeight: 600, fontSize: "0.8rem", display: "inline-block" }}
                  >
                    ⏱ ~{step.time}
                  </motion.span>
                </div>
                <div style={{ order: i % 2 === 0 ? 2 : 1 }}>
                  <TiltCard
                    style={{ borderRadius: "var(--radius-2xl)", overflow: "hidden", height: "360px", boxShadow: "0 20px 60px rgba(0,0,0,0.1)" }}
                    data-cursor="image"
                    data-cursor-text="View"
                  >
                    <motion.img
                      src={step.img}
                      alt={step.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      whileHover={{ scale: 1.06 }}
                      transition={{ ...slow }}
                      data-cursor="image"
                      data-cursor-text="View"
                    />
                  </TiltCard>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <style>{`@media (max-width: 768px) { .container div[style*="1fr 1fr"] { grid-template-columns: 1fr !important; } .container div[style*="1fr 1fr"] > div { order: unset !important; } }`}</style>
      </section>

      {/* ─── FAQ ─── */}
      <section style={{ background: "var(--sand)", padding: "6rem 0" }}>
        <div className="container">
          <CharacterReveal
            text="Questions? Answered."
            as="h2"
            className="display"
            style={{ fontSize: "2.5rem", textAlign: "center", marginBottom: "3rem" }}
          />
          <div style={{ maxWidth: "700px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ ...smooth, delay: i * 0.08 }}
                viewport={{ once: true }}
                whileHover={{ y: -4, boxShadow: "0 12px 40px rgba(0,0,0,0.08)" }}
                style={{ background: "white", borderRadius: "var(--radius-lg)", padding: "1.5rem 1.75rem", boxShadow: "0 1px 4px rgba(0,0,0,0.04)", cursor: "default" }}
                data-cursor="card"
                data-cursor-text="View"
              >
                <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "1rem", marginBottom: "0.5rem" }}>{faq.q}</div>
                <p style={{ color: "var(--muted)", fontSize: "0.92rem", lineHeight: 1.7 }}>{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <Spotlight>
        <section style={{ background: "var(--dark)", padding: "7rem 0", textAlign: "center" }}>
          <div className="container">
            <CharacterReveal
              text="Sounds good? Let's go."
              as="h2"
              className="display"
              style={{ fontSize: "clamp(2rem, 5vw, 3rem)", color: "white", marginBottom: "1rem" }}
            />
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ ...smooth, delay: 0.15 }}
              viewport={{ once: true }}
              style={{ color: "rgba(255,255,255,0.5)", marginBottom: "2rem", fontSize: "1.05rem" }}
            >
              Download free and invite your squad in the next 10 minutes.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ ...smooth, delay: 0.25 }}
              viewport={{ once: true }}
            >
              <Magnetic>
                <a href={brand.appStore} className="btn" style={{ background: "white", color: "var(--dark)", fontWeight: 700, fontSize: "1.05rem", padding: "1rem 2.25rem" }} data-cursor="cta" data-cursor-text="Click">Get Tripeee Free →</a>
              </Magnetic>
            </motion.div>
          </div>
        </section>
      </Spotlight>
    </>
  );
}
