import Marquee from "react-fast-marquee";

const MARQUEE_ITEMS_1 = [
  "ZERO-KNOWLEDGE PROOFS",
  "DECENTRALIZED TRUST",
  "BENNETT UNIVERSITY",
  "IBF BU · SUMMIT 2026",
  "CONSENSUS PRIMITIVES",
  "CRYPTOGRAPHY & CODE",
  "APRIL 6 — 11, 2026",
  "BUILDERS & RESEARCHERS",
];

const MARQUEE_ITEMS_2 = [
  "INDIAN BLOCKCHAIN FRATERNITY",
  "SIX DAYS · ONE CAMPUS",
  "RECURSIVE SNARKS",
  "MEV & PROTOCOL DESIGN",
  "RIGOR OVER HYPE",
  "EMPOWERING STUDENT FOUNDERS",
  "GREATER NOIDA · INDIA",
];

export default function EditorialMarquee() {
  return (
    <section
      className="relative py-12 bg-[#0c1222]/60 border-y border-[var(--ibf-border-gold)] overflow-hidden"
      data-testid="editorial-marquee-section"
    >
      <div className="glow-radial opacity-30" />

      {/* Row 1 — Leftward fast ticker */}
      <Marquee gradient={false} speed={55} pauseOnHover>
        <div className="flex items-center gap-10 pr-10">
          {MARQUEE_ITEMS_1.map((item, idx) => (
            <div key={`m1-${idx}`} className="flex items-center gap-10 whitespace-nowrap">
              <span className="font-serif text-3xl md:text-5xl tracking-tight text-[var(--ibf-text)] uppercase">
                {item}
              </span>
              <span className="w-2.5 h-2.5 rotate-45 border border-[var(--ibf-gold)] bg-[var(--ibf-gold-muted)]" />
            </div>
          ))}
        </div>
      </Marquee>

      <div className="h-4" />

      {/* Row 2 — Rightward slower ticker in gold outline */}
      <Marquee gradient={false} speed={38} direction="right" pauseOnHover>
        <div className="flex items-center gap-10 pr-10">
          {MARQUEE_ITEMS_2.map((item, idx) => (
            <div key={`m2-${idx}`} className="flex items-center gap-10 whitespace-nowrap">
              <span className="font-serif text-2xl md:text-4xl text-outline tracking-wider uppercase opacity-85">
                {item}
              </span>
              <span className="w-2 h-2 rounded-full bg-[var(--ibf-gold)]" />
            </div>
          ))}
        </div>
      </Marquee>
    </section>
  );
}
