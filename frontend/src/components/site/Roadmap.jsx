import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ROADMAP } from "../../data/content";

const ease = [0.16, 1, 0.3, 1];

export default function Roadmap() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start 60%", "end 40%"],
    });
    const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

    return (
        <section
            id="roadmap"
            className="relative py-28 md:py-40"
            data-testid="roadmap-section"
        >
            <div className="mx-auto max-w-7xl px-6 md:px-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end mb-16">
                    <div className="md:col-span-7">
                        <div className="eyebrow mb-4">— Programme</div>
                        <h2 className="h-display text-4xl md:text-5xl lg:text-6xl text-[var(--ibf-text)]">
                            Six days,
                            <br />
                            <em className="italic text-[var(--ibf-gold)]">measured slowly.</em>
                        </h2>
                    </div>
                    <div className="md:col-span-4 md:col-start-9">
                        <p className="text-[var(--ibf-text-dim)] leading-relaxed">
                            A day-by-day roadmap for April 6 – 11, 2026. Programme details
                            will drop closer to the event.
                        </p>
                    </div>
                </div>

                <div ref={ref} className="relative pl-6 md:pl-24">
                    {/* Static rail */}
                    <div className="absolute left-2 md:left-10 top-0 bottom-0 w-px bg-[var(--ibf-border)]" />
                    {/* Scroll-linked gold rail */}
                    <motion.div
                        style={{ scaleY: lineScale, transformOrigin: "top" }}
                        className="absolute left-2 md:left-10 top-0 bottom-0 w-px bg-[var(--ibf-gold)] shadow-[0_0_18px_rgba(212,175,55,0.55)]"
                        aria-hidden="true"
                    />

                    <div className="space-y-14 md:space-y-24">
                        {ROADMAP.map((d, i) => (
                            <motion.div
                                key={d.day}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.9, ease, delay: i * 0.04 }}
                                className="relative grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-start"
                                data-testid={`roadmap-day-${i + 1}`}
                            >
                                {/* Node */}
                                <div className="absolute -left-[13px] md:-left-[calc(3.5rem+13px)] top-2 w-4 h-4 rounded-full bg-[var(--ibf-bg)] border-2 border-[var(--ibf-gold)] shadow-[0_0_18px_rgba(212,175,55,0.6)]" />

                                <div className="md:col-span-3">
                                    <div className="eyebrow-dim mb-1">{d.date}</div>
                                    <div className="font-serif text-2xl md:text-3xl text-[var(--ibf-gold)]">
                                        {d.day}
                                    </div>
                                </div>
                                <div className="md:col-span-5">
                                    <h3 className="font-serif text-3xl md:text-4xl text-[var(--ibf-text)] leading-tight">
                                        {d.title}
                                    </h3>
                                </div>
                                <div className="md:col-span-4">
                                    <p className="text-[var(--ibf-text-dim)] leading-relaxed">
                                        {d.body}
                                    </p>
                                    <div className="ibf-hairline mt-6" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
