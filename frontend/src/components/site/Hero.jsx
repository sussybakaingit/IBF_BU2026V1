import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import ParticleField from "./ParticleField";
import { EVENT } from "../../data/content";

const ease = [0.16, 1, 0.3, 1];

const line = {
    hidden: { y: "110%" },
    visible: (i = 0) => ({
        y: "0%",
        transition: { delay: 0.1 + i * 0.12, duration: 1.1, ease },
    }),
};

const fade = {
    hidden: { opacity: 0, y: 24 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { delay: 0.7 + i * 0.1, duration: 0.9, ease },
    }),
};

export default function Hero() {
    return (
        <section
            id="top"
            className="relative min-h-[100svh] w-full overflow-hidden"
            data-testid="hero-section"
        >
            {/* Particle blockchain nodes canvas */}
            <div className="absolute inset-0">
                <ParticleField className="absolute inset-0 w-full h-full" />
            </div>

            {/* Radial glow */}
            <div className="glow-radial" />

            {/* Vertical rule */}
            <div className="hidden lg:block absolute top-0 bottom-0 left-10 w-px bg-[var(--ibf-border)]" />
            <div className="hidden lg:block absolute top-0 bottom-0 right-10 w-px bg-[var(--ibf-border)]" />

            <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10 pt-40 md:pt-48 pb-24">
                {/* Top meta row */}
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fade}
                    custom={-3}
                    className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16"
                >
                    <div>
                        <div className="eyebrow mb-3">— The Blockchain Summit</div>
                        <div className="eyebrow-dim">
                            Bennett University · Greater Noida · India
                        </div>
                    </div>
                    <div className="hidden md:block eyebrow-dim">
                        {EVENT.edition}
                    </div>
                </motion.div>

                {/* Kinetic serif headline — line-by-line masked reveal */}
                <h1 className="h-display text-[clamp(3.25rem,10vw,10.5rem)] text-[var(--ibf-text)]">
                    <span className="mask-line">
                        <motion.span initial="hidden" animate="visible" variants={line} custom={0}>
                            An invitation
                        </motion.span>
                    </span>
                    <span className="mask-line">
                        <motion.span initial="hidden" animate="visible" variants={line} custom={1}>
                            to build the{" "}
                            <em className="not-italic text-[var(--ibf-gold)] font-serif">next</em>
                        </motion.span>
                    </span>
                    <span className="mask-line">
                        <motion.span initial="hidden" animate="visible" variants={line} custom={2}>
                            decade of{" "}
                            <em className="italic text-[var(--ibf-gold-soft)]">trust.</em>
                        </motion.span>
                    </span>
                </h1>

                {/* Lower row */}
                <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
                    <motion.p
                        initial="hidden"
                        animate="visible"
                        variants={fade}
                        custom={0}
                        className="md:col-span-6 text-[var(--ibf-text-dim)] text-base md:text-lg leading-relaxed max-w-xl"
                    >
                        {EVENT.tagline}
                    </motion.p>

                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={fade}
                        custom={1}
                        className="md:col-span-3 md:col-start-8"
                    >
                        <div className="eyebrow-dim mb-2">Dates</div>
                        <div className="font-serif text-3xl md:text-4xl text-[var(--ibf-text)] leading-none">
                            April 6<span className="text-[var(--ibf-gold)]"> — </span>11
                        </div>
                        <div className="mt-2 text-sm text-[var(--ibf-text-dim)]">
                            MMXXVI · Six days
                        </div>
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={fade}
                        custom={2}
                        className="md:col-span-2"
                    >
                        <a
                            href="#manifesto"
                            className="group inline-flex items-center gap-3 text-sm uppercase tracking-[0.24em] text-[var(--ibf-gold)] ibf-gold-ring"
                            data-testid="hero-scroll-cta"
                        >
                            Enter
                            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[var(--ibf-border-gold)] group-hover:bg-[var(--ibf-gold-muted)] transition-colors">
                                <ArrowDownRight className="w-4 h-4" />
                            </span>
                        </a>
                    </motion.div>
                </div>
            </div>

            {/* Bottom hairline + ticker */}
            <div className="absolute bottom-0 left-0 right-0">
                <div className="ibf-hairline" />
                <div className="mx-auto max-w-7xl px-6 md:px-10 py-4 flex items-center justify-between text-xs text-[var(--ibf-text-faint)] uppercase tracking-[0.28em]">
                    <span>Scroll</span>
                    <span className="hidden md:inline">
                        IBF · BU / Blockchain Summit / 26
                    </span>
                    <span>01 / 09</span>
                </div>
            </div>
        </section>
    );
}
