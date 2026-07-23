import { motion } from "framer-motion";
import { MANIFESTO } from "../../data/content";

const ease = [0.16, 1, 0.3, 1];

export default function Manifesto() {
    return (
        <section
            id="manifesto"
            className="relative py-28 md:py-40"
            data-testid="manifesto-section"
        >
            <div className="mx-auto max-w-7xl px-6 md:px-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 mb-16">
                    <div className="md:col-span-4">
                        <div className="eyebrow mb-6">— Manifesto</div>
                        <h2 className="h-display text-4xl md:text-5xl lg:text-6xl text-[var(--ibf-text)]">
                            A society of{" "}
                            <em className="italic text-[var(--ibf-gold)]">builders,</em>
                            <br />
                            held to a{" "}
                            <em className="italic text-[var(--ibf-gold-soft)]">standard.</em>
                        </h2>
                    </div>
                    <div className="md:col-span-6 md:col-start-7 self-end">
                        <p className="text-base md:text-lg text-[var(--ibf-text-dim)] leading-relaxed max-w-xl">
                            Three principles behind IBF BU. Read them slowly — they inform
                            every hour of the six-day programme.
                        </p>
                    </div>
                </div>

                <div className="space-y-16 md:space-y-24">
                    {MANIFESTO.map((c, i) => (
                        <motion.div
                            key={c.n}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.9, ease, delay: i * 0.05 }}
                            className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start"
                            data-testid={`manifesto-chapter-${c.n}`}
                        >
                            <div className="md:col-span-2">
                                <div
                                    className="font-serif text-7xl md:text-8xl text-outline leading-none"
                                    aria-hidden="true"
                                >
                                    {c.n}
                                </div>
                            </div>
                            <div className="md:col-span-5">
                                <h3 className="font-serif text-3xl md:text-4xl text-[var(--ibf-text)] leading-tight">
                                    {c.heading}
                                </h3>
                            </div>
                            <div className="md:col-span-4 md:col-start-9">
                                <p className="text-[var(--ibf-text-dim)] leading-relaxed text-base">
                                    {c.body}
                                </p>
                                <div className="ibf-hairline mt-8" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
