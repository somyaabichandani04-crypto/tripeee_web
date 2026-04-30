"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/*
  Scroll-driven text reveal — each word fades in as you scroll.
  Like the Pioneer/HOOL LABS cinematic text reveals.
*/
export function ScrollTextReveal({ text, className = "", style = {} }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "start 0.25"],
  });

  const words = text.split(" ");

  return (
    <span ref={ref} className={className} style={{ display: "flex", flexWrap: "wrap", gap: "0.3em", ...style }}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1.5 / words.length;
        return <Word key={i} progress={scrollYProgress} range={[start, Math.min(end, 1)]}>{word}</Word>;
      })}
    </span>
  );
}

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.08, 1]);
  const y = useTransform(progress, range, [12, 0]);
  const blur = useTransform(progress, range, [4, 0]);
  return (
    <motion.span style={{ opacity, y, filter: blur.get ? undefined : "none", display: "inline-block" }}>
      {children}
    </motion.span>
  );
}

/*
  Scroll-driven character reveal — each character slides up with stagger.
  For dramatic hero headlines.
*/
export function CharacterReveal({ text, className = "", style = {}, as = "h2" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "start 0.4"],
  });

  const chars = text.split("");
  const Tag = motion[as] || motion.h2;

  return (
    <Tag ref={ref} className={className} style={{ overflow: "hidden", ...style }}>
      {chars.map((char, i) => {
        const start = i / chars.length;
        const end = start + 1.5 / chars.length;
        return <Char key={i} progress={scrollYProgress} range={[start, Math.min(end, 1)]}>{char}</Char>;
      })}
    </Tag>
  );
}

function Char({ children, progress, range }) {
  const y = useTransform(progress, range, ["100%", "0%"]);
  const opacity = useTransform(progress, range, [0, 1]);
  return (
    <motion.span style={{ display: "inline-block", y, opacity, whiteSpace: children === " " ? "pre" : "normal" }}>
      {children}
    </motion.span>
  );
}

/*
  Horizontal scroll section — content scrolls horizontally as you scroll down.
  Pin the section and translate content.
*/
export function HorizontalScroll({ children, style = {} }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);

  return (
    <section ref={ref} style={{ height: "300vh", position: "relative", ...style }}>
      <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden", display: "flex", alignItems: "center" }}>
        <motion.div style={{ x, display: "flex", gap: "2rem", paddingLeft: "4rem", paddingRight: "4rem" }}>
          {children}
        </motion.div>
      </div>
    </section>
  );
}

/*
  Clip-path reveal — content reveals with a circular or rectangular clip-path on scroll.
*/
export function ClipReveal({ children, className = "", style = {} }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.15"],
  });
  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(8% 8% 8% 8% round 2.5rem)", "inset(0% 0% 0% 0% round 0rem)"]
  );
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);

  return (
    <motion.div ref={ref} className={className} style={{ clipPath, scale, ...style }}>
      {children}
    </motion.div>
  );
}

/*
  Scale-on-scroll — image or element grows from small to full as you scroll.
*/
export function ScaleReveal({ children, className = "", style = {} }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.15"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.4], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [40, 0]);
  const borderRadius = useTransform(scrollYProgress, [0, 1], ["2rem", "0rem"]);

  return (
    <motion.div ref={ref} className={className} style={{ scale, opacity, y, borderRadius, overflow: "hidden", ...style }}>
      {children}
    </motion.div>
  );
}
