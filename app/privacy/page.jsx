"use client";
import { brand, colors } from "../../brand";
import ScrollReveal from "../../components/ScrollReveal";

const sections = [
  { title: "1. What We Collect", body: "We collect your phone number (for OTP login), name, and profile photo if provided. We also collect trip data you create: destinations, expenses, itinerary items, chat messages, poll responses, notes, and photos you upload. We do not collect your location without explicit permission." },
  { title: "2. How We Use Your Data", body: "Your data is used solely to provide the Tripeee service — syncing trip data with your group, calculating expense splits, powering group chat, and generating AI features. We do not sell your data. We do not share it with advertisers." },
  { title: "3. AI Features", body: "AI features (Roast Mode, Personality Quiz, Caption Generator, Packing AI) process trip data on-the-fly via OpenAI's API. We do not store the AI prompts after processing. AI results are saved in your account so you can revisit them." },
  { title: "4. Data Storage", body: "Your data is stored on secure servers. We use industry-standard encryption (HTTPS, AES-256 at rest). Trip data is retained for as long as your account is active. You can delete your account and all data at any time from Settings." },
  { title: "5. Cookies", body: "The Tripeee website uses minimal cookies for analytics (page views, feature usage). We use privacy-compliant analytics. You can opt out at any time." },
  { title: "6. Your Rights", body: `You have the right to access, correct, or delete your personal data at any time. To do this, go to Settings > Account > Delete Account or email us at ${brand.email}.` },
  { title: "7. Contact", body: `Questions about this policy? Email us at ${brand.email}. We respond within 48 hours.` },
];

export default function PrivacyPage() {
  return (
    <>
      <section style={{ background: "var(--dark)", paddingTop: "10rem", paddingBottom: "4rem", textAlign: "center" }}>
        <div className="container">
          <h1 className="display hero-fade-2" style={{ fontSize: "3.5rem", color: "white", marginBottom: "0.75rem" }}>Privacy Policy</h1>
          <p className="hero-fade-3" style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.9rem" }}>Last updated: March 2025</p>
        </div>
      </section>
      <section style={{ background: "white", padding: "5rem 0" }}>
        <div className="container" style={{ maxWidth: "720px" }}>
          {sections.map((s, i) => (
            <ScrollReveal key={s.title} delay={i * 0.06}>
              <div style={{ marginBottom: "2.5rem" }}>
                <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "1.15rem", marginBottom: "0.75rem", paddingLeft: "1rem", borderLeft: `3px solid ${colors.coral}` }}>{s.title}</h2>
                <p style={{ color: "var(--muted)", lineHeight: 1.8, fontSize: "0.95rem" }}>{s.body}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </>
  );
}
