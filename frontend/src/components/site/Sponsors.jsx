import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SPONSORS } from "../../data/content";

const ease = [0.16, 1, 0.3, 1];

export default function Sponsors() {
    return (
        <section
            id="sponsors"
            className="relative py-28 md:py-40"
            data-testid="sponsors-section"
        >
            <div className="mx-auto max-w-7xl px-6 md:px-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end mb-16">
                    <div className="md:col-span-7">
                        <div className="eyebrow mb-4">— In partnership with</div>
                        <h2 className="h-display text-4xl md:text-5xl lg:text-6xl text-[var(--ibf-text)]">
                            Standing{" "}
                            <em className="italic text-[var(--ibf-gold)]">alongside</em>
                            <br />
                            the builders.
                        </h2>
                    </div>
                    <div className="md:col-span-4 md:col-start-9">
                        <p className="text-[var(--ibf-text-dim)] leading-relaxed">
                            The 2026 edition is presented with the support of partners
                            committed to the open web.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                    {SPONSORS.map((s, i) => (
                        <motion.a
                            key={s.name}
                            href={s.link}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-80px" }}
                            transition={{ duration: 0.9, ease, delay: i * 0.08 }}
                            className="group ibf-glass p-10 md:p-14 relative overflow-hidden rounded-sm"
                            data-testid={`sponsor-card-${s.name.toLowerCase().replace(/\s+/g, "-")}`}
                        >
                            {/* Ambient gold glow */}
                            <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                                style={{
                                    background:
                                        "radial-gradient(closest-side, rgba(212,175,55,0.22), transparent 70%)",
                                    filter: "blur(20px)",
                                }}
                            />

                            <div className="flex items-start justify-between mb-16">
                                <div className="eyebrow">{s.tier}</div>
                                <ArrowUpRight className="w-5 h-5 text-[var(--ibf-text-dim)] group-hover:text-[var(--ibf-gold)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                            </div>

                            {/* Logo lockup — either image or fallback wordmark */}
                            <div className="flex items-end justify-between">
                                <div>
                                    <div className="font-serif text-5xl md:text-6xl text-[var(--ibf-text)] group-hover:text-[var(--ibf-gold)] transition-colors">
                                        {s.name}
                                    </div>
                                    <div className="mt-3 eyebrow-dim">
                                        Blockchain Summit · 2026
                                    </div>
                                </div>
                                <img
                                    src={s.logo}
                                    alt={`${s.name} logo`}
                                    onError={(e) => {
                                        e.currentTarget.style.display = "none";
                                    }}
                                    className="h-16 md:h-20 opacity-90 filter grayscale group-hover:grayscale-0 transition-all"
                                />
                            </div>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
}
