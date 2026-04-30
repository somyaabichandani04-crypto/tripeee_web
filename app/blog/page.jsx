"use client";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { colors, blogPosts, brand } from "../../brand";
import { CharacterReveal, ScaleReveal } from "../../components/TextReveal";

const smooth = { type: "spring", damping: 30, stiffness: 100, mass: 0.8 };
const cinematic = { duration: 1.4, ease: [0.25, 0.1, 0.25, 1] };

const blogImages = [
  "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80",
  "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80",
  "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
  "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
  "https://images.unsplash.com/photo-1527631746610-bca00a040d60?w=800&q=80",
  "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80",
];

function TiltCard({ children, style = {}, className = "" }) {
  const ref = useRef(null);
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const sRX = useSpring(rotX, { damping: 20, stiffness: 180 });
  const sRY = useSpring(rotY, { damping: 20, stiffness: 180 });
  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        ...style,
        rotateX: sRX,
        rotateY: sRY,
        transformPerspective: 800,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={(e) => {
        const r = ref.current.getBoundingClientRect();
        rotX.set(((e.clientY - r.top) / r.height - 0.5) * -12);
        rotY.set(((e.clientX - r.left) / r.width - 0.5) * 12);
      }}
      onMouseLeave={() => {
        rotX.set(0);
        rotY.set(0);
      }}
      data-cursor="card"
      data-cursor-text="Read"
    >
      {children}
    </motion.div>
  );
}

function Magnetic({ children, strength = 0.3 }) {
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
      data-cursor="cta"
      data-cursor-text="Click"
    >
      {children}
    </motion.div>
  );
}

export default function BlogPage() {
  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImgY = useTransform(heroScroll, [0, 1], ["0%", "30%"]);

  return (
    <>
      {/* ── Hero Section ── */}
      <section
        ref={heroRef}
        style={{
          minHeight: "60vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          background: "var(--dark)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <motion.div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1920&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.15,
            y: heroImgY,
          }}
        />
        <div
          className="container"
          style={{ position: "relative", zIndex: 1, paddingTop: "6rem" }}
        >
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...cinematic, delay: 0.1 }}
            style={{
              fontFamily: "var(--font-heading)",
              fontWeight: 600,
              fontSize: "0.85rem",
              color: colors.golden,
              letterSpacing: "0.03em",
              textTransform: "uppercase",
              marginBottom: "1rem",
            }}
          >
            Blog
          </motion.p>
          <motion.h1
            className="display"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...cinematic, delay: 0.3 }}
            style={{
              fontSize: "clamp(2.5rem, 6vw, 4rem)",
              color: "white",
              marginBottom: "1rem",
            }}
          >
            Travel guides & trip tips.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...cinematic, delay: 0.5 }}
            style={{
              color: "rgba(255,255,255,0.55)",
              fontSize: "1.1rem",
              maxWidth: "460px",
              margin: "0 auto",
            }}
          >
            Packing lists, destination guides, budget breakdowns and everything
            in between.
          </motion.p>
        </div>
      </section>

      {/* ── Blog Cards Grid ── */}
      <section style={{ background: "white", padding: "6rem 0" }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "1.25rem",
            }}
          >
            {blogPosts.map((post, i) => (
              <motion.div
                key={post.slug}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ ...smooth, delay: i * 0.1 }}
                viewport={{ once: true, margin: "-50px" }}
              >
                <TiltCard style={{ height: "100%" }}>
                  <motion.div
                    style={{
                      borderRadius: "var(--radius-xl)",
                      overflow: "hidden",
                      background: "var(--sand)",
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                    }}
                    whileHover={{
                      y: -6,
                      scale: 1.02,
                      boxShadow: "0 16px 50px rgba(0,0,0,0.08)",
                    }}
                    transition={{ type: "spring", damping: 25, stiffness: 200 }}
                  >
                    <motion.div
                      style={{
                        height: "200px",
                        position: "relative",
                        overflow: "hidden",
                      }}
                      whileHover="imgHover"
                    >
                      <motion.img
                        src={blogImages[i % blogImages.length]}
                        alt={post.title}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                        variants={{
                          imgHover: { scale: 1.05 },
                        }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                      />
                      <span
                        style={{
                          position: "absolute",
                          top: "1rem",
                          right: "1rem",
                          background: "rgba(0,0,0,0.6)",
                          backdropFilter: "blur(10px)",
                          color: "white",
                          padding: "0.25rem 0.75rem",
                          borderRadius: "var(--radius-full)",
                          fontSize: "0.7rem",
                          fontWeight: 600,
                          fontFamily: "var(--font-heading)",
                        }}
                      >
                        {post.category}
                      </span>
                    </motion.div>
                    <div
                      style={{
                        padding: "1.5rem",
                        flex: 1,
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          gap: "0.75rem",
                          marginBottom: "0.75rem",
                          color: "var(--muted)",
                          fontSize: "0.8rem",
                        }}
                      >
                        <span>{post.date}</span>
                        <span>·</span>
                        <span>{post.readTime} read</span>
                      </div>
                      <h3
                        style={{
                          fontFamily: "var(--font-heading)",
                          fontWeight: 700,
                          fontSize: "1.05rem",
                          marginBottom: "0.5rem",
                          lineHeight: 1.35,
                          flex: 1,
                        }}
                      >
                        {post.title}
                      </h3>
                      <p
                        style={{
                          color: "var(--muted)",
                          fontSize: "0.88rem",
                          lineHeight: 1.6,
                          marginBottom: "1rem",
                        }}
                      >
                        {post.excerpt}
                      </p>
                      <Link
                        href={`/blog/${post.slug}`}
                        style={{
                          fontFamily: "var(--font-heading)",
                          fontWeight: 600,
                          fontSize: "0.88rem",
                          color: colors.coral,
                        }}
                        data-cursor="cta"
                        data-cursor-text="Read"
                      >
                        Read Article →
                      </Link>
                    </div>
                  </motion.div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
        <style>{`@media (max-width: 768px) { .container > div[style*="repeat(3"] { grid-template-columns: 1fr !important; } }`}</style>
      </section>

      {/* ── Newsletter Section ── */}
      <section
        style={{
          background: "var(--dark)",
          padding: "6rem 0",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Subtle glow spotlight */}
        <motion.div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: "600px",
            height: "600px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255,190,11,0.06) 0%, transparent 70%)",
            transform: "translate(-50%, -50%)",
            pointerEvents: "none",
          }}
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ ...cinematic, delay: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            style={{ fontSize: "2.5rem", marginBottom: "1rem" }}
          >
            ✉️
          </motion.div>
          <CharacterReveal
            text="Get trip ideas in your inbox."
            as="h3"
            className="display"
            style={{
              fontSize: "2rem",
              color: "white",
              marginBottom: "0.75rem",
            }}
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ ...cinematic, delay: 0.2 }}
            viewport={{ once: true, margin: "-50px" }}
            style={{
              color: "rgba(255,255,255,0.5)",
              fontSize: "0.95rem",
              marginBottom: "2rem",
            }}
          >
            Weekly destination guides, packing tips and travel inspo.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ ...cinematic, delay: 0.4 }}
            viewport={{ once: true, margin: "-50px" }}
            style={{
              display: "flex",
              gap: "0.75rem",
              justifyContent: "center",
              flexWrap: "wrap",
              maxWidth: "460px",
              margin: "0 auto",
            }}
          >
            <input
              type="email"
              placeholder="your@email.com"
              style={{
                flex: 1,
                minWidth: "220px",
                padding: "0.875rem 1.25rem",
                borderRadius: "var(--radius-full)",
                border: "1px solid rgba(255,255,255,0.15)",
                fontFamily: "var(--font-body)",
                fontSize: "0.95rem",
                background: "rgba(255,255,255,0.06)",
                color: "white",
                outline: "none",
              }}
            />
            <Magnetic>
              <button
                className="btn"
                style={{
                  background: "white",
                  color: "var(--dark)",
                  fontWeight: 700,
                }}
              >
                Subscribe
              </button>
            </Magnetic>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ ...cinematic, delay: 0.6 }}
            viewport={{ once: true, margin: "-50px" }}
            style={{
              color: "rgba(255,255,255,0.3)",
              fontSize: "0.8rem",
              marginTop: "0.75rem",
            }}
          >
            No spam. Unsubscribe anytime.
          </motion.p>
        </div>
      </section>
    </>
  );
}
