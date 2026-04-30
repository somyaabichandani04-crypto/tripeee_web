"use client";
import { colors } from "../brand";

export default function NewsletterSignup() {
  return (
    <div style={{ marginTop:"4rem", background:"linear-gradient(135deg, var(--navy), #1B3A5C)", borderRadius:"var(--radius-xl)", padding:"3rem", textAlign:"center" }}>
      <div style={{ fontSize:"2.5rem", marginBottom:"0.75rem" }}>✉️</div>
      <h3 style={{ fontFamily:"var(--font-heading)", fontWeight:800, fontSize:"1.5rem", color:"white", marginBottom:"0.5rem" }}>
        Get Trip Ideas in Your Inbox
      </h3>
      <p style={{ color:"rgba(255,255,255,0.65)", fontSize:"0.95rem", marginBottom:"1.5rem" }}>
        Weekly destination guides, packing tips and trip inspo for Indian travelers.
      </p>
      <div style={{ display:"flex", gap:"0.75rem", justifyContent:"center", flexWrap:"wrap", maxWidth:"480px", margin:"0 auto" }}>
        <input type="email" placeholder="your@email.com" style={{
          flex:1, minWidth:"220px", padding:"0.875rem 1.25rem",
          borderRadius:"var(--radius-full)", border:"none",
          fontFamily:"var(--font-body)", fontSize:"0.95rem",
          background:"rgba(255,255,255,0.12)", color:"white", outline:"none",
        }} />
        <button className="btn btn-primary" type="button" style={{ whiteSpace:"nowrap" }}>Subscribe →</button>
      </div>
      <p style={{ color:"rgba(255,255,255,0.4)", fontSize:"0.8rem", marginTop:"0.75rem" }}>No spam. Unsubscribe anytime.</p>
    </div>
  );
}
