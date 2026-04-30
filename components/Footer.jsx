"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { brand, colors, nav } from "../brand";

const ease = [0.16, 1, 0.3, 1];


export default function Footer() {
  return (
    <footer style={{ background: "var(--dark)", color: "rgba(255,255,255,0.6)", paddingTop: "5rem", paddingBottom: "3rem" }}>
      <style>{`
        .ft-link { transition: color 0.2s ease; }
        .ft-link:hover { color: white !important; }
      `}</style>

      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          viewport={{ once: true, margin: "-100px" }}
          style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "3rem", marginBottom: "4rem" }}
        >
          {/* Brand col */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0, ease }}
            viewport={{ once: true }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", damping: 20 }}
              style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.25rem" }}
            >
              <div style={{
                width: "32px", height: "32px", borderRadius: "8px",
                background: `linear-gradient(135deg, ${colors.coral}, ${colors.golden})`,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px",
              }}>✈️</div>
              <span style={{ fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: "1.15rem", color: "white", letterSpacing: "-0.02em" }}>
                {brand.name}
              </span>
            </motion.div>
            <p style={{ fontSize: "0.9rem", lineHeight: 1.7, maxWidth: "280px", marginBottom: "1.5rem" }}>
              The all-in-one app for stress-free group travel. Plan, split, vibe — together.
            </p>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              {[
                { label: "𝕏", href: brand.twitter },
                { label: "IG", href: brand.instagram },
              ].map(s => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  style={{
                    width: "36px", height: "36px", borderRadius: "50%",
                    background: "rgba(255,255,255,0.08)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "0.8rem", color: "rgba(255,255,255,0.6)",
                    fontWeight: 700,
                  }}
                  whileHover={{ scale: 1.15, background: colors.coral, color: "white" }}
                  transition={{ type: "spring", damping: 15, stiffness: 200 }}
                >{s.label}</motion.a>
              ))}
            </div>
          </motion.div>

          {/* Product */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease }}
            viewport={{ once: true }}
          >
            <h4 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, color: "white", marginBottom: "1.25rem", fontSize: "0.85rem", letterSpacing: "0.03em", textTransform: "uppercase" }}>Product</h4>
            {nav.map(n => (
              <motion.div
                key={n.href}
                whileHover={{ x: 4, color: "white" }}
                transition={{ type: "spring", damping: 20 }}
                data-cursor="link"
              >
                <Link href={n.href} className="ft-link"
                  style={{ display: "block", padding: "0.35rem 0", fontSize: "0.9rem", color: "rgba(255,255,255,0.5)" }}
                >{n.label}</Link>
              </motion.div>
            ))}
          </motion.div>

          {/* Download */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease }}
            viewport={{ once: true }}
          >
            <h4 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, color: "white", marginBottom: "1.25rem", fontSize: "0.85rem", letterSpacing: "0.03em", textTransform: "uppercase" }}>Download</h4>
            {[
              { label: "App Store (iOS)", href: brand.appStore },
              { label: "Google Play", href: brand.playStore },
            ].map(l => (
              <motion.div
                key={l.label}
                whileHover={{ x: 4, color: "white" }}
                transition={{ type: "spring", damping: 20 }}
                data-cursor="link"
              >
                <a href={l.href} className="ft-link"
                  style={{ display: "block", padding: "0.35rem 0", fontSize: "0.9rem", color: "rgba(255,255,255,0.5)" }}
                >{l.label}</a>
              </motion.div>
            ))}
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease }}
            viewport={{ once: true }}
          >
            <h4 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, color: "white", marginBottom: "1.25rem", fontSize: "0.85rem", letterSpacing: "0.03em", textTransform: "uppercase" }}>Contact</h4>
            <motion.div
              whileHover={{ x: 4, color: "white" }}
              transition={{ type: "spring", damping: 20 }}
              data-cursor="link"
            >
              <a href={`mailto:${brand.email}`} className="ft-link"
                style={{ display: "block", padding: "0.35rem 0", fontSize: "0.9rem", color: "rgba(255,255,255,0.5)" }}
              >{brand.email}</a>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
          style={{
            borderTop: "1px solid rgba(255,255,255,0.08)",
            paddingTop: "1.5rem",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1rem",
            fontSize: "0.8rem",
            color: "rgba(255,255,255,0.3)",
          }}
        >
          <span>© 2025 {brand.name}. All rights reserved.</span>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            <Link href="/privacy" className="ft-link" style={{ color: "rgba(255,255,255,0.3)" }}>Privacy</Link>
            <Link href="/terms" className="ft-link" style={{ color: "rgba(255,255,255,0.3)" }}>Terms</Link>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer .container > div:first-child > div {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 480px) {
          footer .container > div:first-child > div {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
