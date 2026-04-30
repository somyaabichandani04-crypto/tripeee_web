"use client";
import { motion, useMotionValue, useSpring, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { brand, colors, plans } from "../../brand";
import { CharacterReveal, ScaleReveal } from "../../components/TextReveal";

const smooth = { type: "spring", damping: 30, stiffness: 100, mass: 0.8 };
const cinematic = { duration: 1.4, ease: [0.25, 0.1, 0.25, 1] };

function Magnetic({ children, strength = 0.3 }) {
  const ref = useRef(null);
  const x = useMotionValue(0); const y = useMotionValue(0);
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
  const rotX = useMotionValue(0); const rotY = useMotionValue(0);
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
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(600px circle at ${pos.x}% ${pos.y}%, rgba(255,190,11,0.06), transparent 60%)`, pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
}

export default function PricingPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", background: "var(--dark)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, rgba(255,190,11,0.08), transparent 60%)" }} />
        <div className="container" style={{ position: "relative", zIndex: 1, paddingTop: "6rem" }}>
          <motion.p
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            transition={{ ...cinematic, delay: 0.1 }}
            style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "0.85rem", color: colors.golden, letterSpacing: "0.03em", textTransform: "uppercase", marginBottom: "1rem" }}
          >Pricing</motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            transition={{ ...cinematic, delay: 0.3 }}
            className="display" style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", color: "white", marginBottom: "1.25rem" }}
          >
            No subscriptions. <span className="gradient-text">Pay per epic trip.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            transition={{ ...cinematic, delay: 0.5 }}
            style={{ color: "rgba(255,255,255,0.55)", fontSize: "1.15rem", maxWidth: "460px", margin: "0 auto" }}
          >Start completely free. Upgrade only when you need the extra magic.</motion.p>
        </div>
      </section>

      {/* ── Pricing Cards ── */}
      <section style={{ background: "white", padding: "6rem 0" }}>
        <div className="container">
          <Spotlight>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.25rem", alignItems: "stretch" }}>
              {plans.map((plan, i) => (
                <TiltCard key={plan.name}>
                  <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ ...smooth, delay: i * 0.15 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    style={{
                      background: plan.popular ? "var(--dark)" : "var(--sand)",
                      borderRadius: "var(--radius-2xl)", padding: "2.5rem",
                      position: "relative", height: "100%", display: "flex", flexDirection: "column",
                      transition: "box-shadow 0.4s cubic-bezier(0.16,1,0.3,1)",
                    }}
                  >
                    {plan.popular && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", damping: 12, stiffness: 200, delay: 0.6 }}
                        style={{ position: "absolute", top: "-12px", left: "50%", transform: "translateX(-50%)", background: colors.coral, color: "white", padding: "0.3rem 1.25rem", borderRadius: "var(--radius-full)", fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "0.75rem", whiteSpace: "nowrap" }}
                      >Most Popular</motion.div>
                    )}
                    <div style={{ marginBottom: "2rem" }}>
                      <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "1.1rem", color: plan.popular ? "rgba(255,255,255,0.7)" : "var(--muted)", marginBottom: "0.5rem" }}>{plan.name}</h2>
                      <div style={{ display: "flex", alignItems: "baseline", gap: "0.25rem" }}>
                        <span style={{ fontFamily: "var(--font-heading)", fontWeight: 900, fontSize: "3.5rem", color: plan.popular ? "white" : "var(--dark)", lineHeight: 1, letterSpacing: "-0.03em" }}>{plan.price}</span>
                        {plan.price !== "Free" && <span style={{ fontSize: "0.9rem", color: plan.popular ? "rgba(255,255,255,0.5)" : "var(--muted)" }}>/{plan.sub}</span>}
                      </div>
                    </div>
                    <ul style={{ listStyle: "none", flex: 1, display: "flex", flexDirection: "column", gap: "0.7rem", marginBottom: "2rem" }}>
                      {plan.items.map((item, idx) => (
                        <motion.li
                          key={item}
                          initial={{ opacity: 0, x: -15 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3 + idx * 0.05 }}
                          viewport={{ once: true }}
                          style={{ display: "flex", alignItems: "center", gap: "0.6rem", fontSize: "0.92rem", color: plan.popular ? "rgba(255,255,255,0.75)" : "var(--dark)" }}
                        >
                          <span style={{ width: "18px", height: "18px", borderRadius: "50%", background: plan.popular ? "rgba(255,255,255,0.1)" : `${plan.color}12`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.6rem", color: plan.popular ? "white" : plan.color, fontWeight: 700, flexShrink: 0 }}>✓</span>
                          {item}
                        </motion.li>
                      ))}
                    </ul>
                    <Magnetic>
                      <a href={brand.appStore} className="btn" style={{ width: "100%", justifyContent: "center", background: plan.popular ? "white" : "var(--dark)", color: plan.popular ? "var(--dark)" : "white", fontWeight: 700, fontSize: "0.95rem" }}>{plan.cta}</a>
                    </Magnetic>
                  </motion.div>
                </TiltCard>
              ))}
            </div>
          </Spotlight>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
            style={{ textAlign: "center", marginTop: "2rem", color: "var(--muted)", fontSize: "0.85rem" }}
          >All prices in Indian Rupees (₹) · No hidden charges · Cancel anytime</motion.p>
        </div>
        <style>{`@media (max-width: 768px) { .container > div[style*="repeat(3"] { grid-template-columns: 1fr !important; } }`}</style>
      </section>

      {/* ── Comparison Table ── */}
      <section style={{ background: "var(--sand)", padding: "6rem 0" }}>
        <div className="container">
          <CharacterReveal text="Full comparison." as="h2" className="display" style={{ fontSize: "2.5rem", textAlign: "center", marginBottom: "3rem" }} />
          <ScaleReveal>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", background: "white", borderRadius: "var(--radius-xl)", overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
                <thead>
                  <tr style={{ background: "var(--dark)" }}>
                    <th style={{ padding: "1rem 1.5rem", textAlign: "left", color: "rgba(255,255,255,0.6)", fontFamily: "var(--font-heading)", fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.03em", textTransform: "uppercase" }}>Feature</th>
                    {plans.map(p => (<th key={p.name} style={{ padding: "1rem 1.5rem", textAlign: "center", color: "white", fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: "0.9rem" }}>{p.name}</th>))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Trip creation","✓","✓","✓"], ["Group voting & ideas","✓","✓","✓"], ["Group chat & polls","✓","✓","✓"],
                    ["Day-wise itinerary","✓","✓","✓"], ["Expense split","✓","✓","✓"], ["Trip gallery & notes","✓","✓","✓"],
                    ["Bookings hub","✓","✓","✓"], ["Location sharing","✓","✓","✓"],
                    ["AI calls per trip","3 free","Unlimited","Unlimited"], ["PDF export","—","✓","✓"],
                    ["India trip templates","—","✓","✓"], ["Smart cost estimator","—","✓","✓"],
                    ["Offline access","—","✓","✓"], ["Custom branding","—","—","✓"],
                    ["Team / college account","—","—","✓"], ["Priority support","—","—","✓"],
                  ].map((row, i) => (
                    <motion.tr
                      key={row[0]}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: i * 0.03 }}
                      viewport={{ once: true }}
                      style={{ background: i % 2 === 0 ? "var(--sand)" : "white", borderBottom: "1px solid var(--stone)" }}
                    >
                      <td style={{ padding: "0.875rem 1.5rem", fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "0.9rem" }}>{row[0]}</td>
                      {row.slice(1).map((cell, j) => (<td key={j} style={{ padding: "0.875rem 1.5rem", textAlign: "center", fontSize: "0.88rem", color: cell === "✓" ? colors.mint : cell === "—" ? "var(--stone)" : colors.coral, fontWeight: 700 }}>{cell}</td>))}
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScaleReveal>
        </div>
      </section>

      {/* ── Pricing FAQ ── */}
      <section style={{ background: "white", padding: "6rem 0" }}>
        <div className="container">
          <CharacterReveal text="Pricing FAQ" as="h2" className="display" style={{ fontSize: "2.5rem", textAlign: "center", marginBottom: "3rem" }} />
          <div style={{ maxWidth: "700px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {[
              { q: "Is the free plan really free?", a: "Yes. No time limit, no credit card. Explorer has everything for most trips — including chat, polls, gallery, and notes." },
              { q: "What does 'per trip' mean?", a: "You pay ₹99 once for one trip. That trip gets all Pro features forever." },
              { q: "Can I upgrade mid-trip?", a: "Yes. Everything is preserved and Pro features unlock immediately." },
              { q: "Discounts for colleges?", a: "Yes! The Squad plan is for colleges and corporate offsites. Email us for bulk pricing." },
            ].map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ ...smooth, delay: i * 0.08 }}
                viewport={{ once: true }}
                whileHover={{ y: -3 }}
                style={{ background: "var(--sand)", borderRadius: "var(--radius-lg)", padding: "1.5rem 1.75rem" }}
              >
                <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "1rem", marginBottom: "0.5rem" }}>{faq.q}</div>
                <p style={{ color: "var(--muted)", fontSize: "0.92rem", lineHeight: 1.7 }}>{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
