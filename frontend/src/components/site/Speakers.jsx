import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SPEAKERS } from "../../data/content";

const ease = [0.16, 1, 0.3, 1];

const FALLBACK_PORTRAITS = [
    "https://images.unsplash.com/photo-1770894807442-108cc33c0a7a?w=900&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1765776830139-72b2184dae5a?w=900&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1764545973653-94c40d993495?w=900&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1758600587730-a11917c13b85?w=900&q=80&auto=format&fit=crop",
    "https://images.pexels.com/photos/24425370/pexels-photo-24425370.jpeg?auto=compress&cs=tinysrgb&w=900",
    "https://images.pexels.com/photos/27015641/pexels-photo-27015641.jpeg?auto=compress&cs=tinysrgb&w=900",
];

export default function Speakers() {
    return (
        <section
            id="speakers"
            className="relative py-28 md:py-40"
            data-testid="speakers-section"
        >
            <div className="mx-auto max-w-7xl px-6 md:px-10">
                {/* Section head */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end mb-16 md:mb-24">
                    <div className="md:col-span-7">
                        <div className="eyebrow mb-4">— The Faculty</div>
                        <h2 className="h-display text-4xl md:text-5xl lg:text-7xl text-[var(--ibf-text)] leading-[0.95]">
                            Six voices,
                            <br />
                            <em className="italic text-[var(--ibf-gold)]">
                                one conversation.
                            </em>
                        </h2>
                    </div>
                    <div className="md:col-span-4 md:col-start-9">
                        <p className="text-[var(--ibf-text-dim)] leading-relaxed">
                            Founders, cryptographers and researchers. Portraits and abstracts
                            coming soon — for now, placeholders.
                        </p>
                        <div className="ibf-hairline mt-8" />
                    </div>
                </div>

                {/* Bento-ish offset grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
                    {SPEAKERS.map((s, i) => (
                        <motion.a
                            key={s.id}
                            href={s.link}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-80px" }}
                            transition={{ duration: 0.8, ease, delay: (i % 3) * 0.08 }}
                            className={`group block ${i % 2 === 1 ? "md:mt-12" : ""}`}
                            data-testid={`speaker-card-${s.id}`}
                        >
                            <div className="frame aspect-[4/5]">
                                <img
                                    src={s.img}
                                    alt={s.name}
                                    onError={(e) => {
                                        e.currentTarget.src =
                                            FALLBACK_PORTRAITS[i % FALLBACK_PORTRAITS.length];
                                    }}
                                    loading="lazy"
                                />
                                {/* number badge */}
                                <div className="absolute top-4 left-4 font-serif text-2xl text-[var(--ibf-gold)]">
                                    {String(s.id).padStart(2, "0")}
                                </div>
                                {/* hover glass overlay */}
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ibf-glass flex items-end p-5">
                                    <div>
                                        <div className="eyebrow-dim mb-2">{s.org}</div>
                                        <p className="text-[var(--ibf-text)] text-sm leading-relaxed">
                                            {s.bio}
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="pt-5 flex items-start justify-between gap-4">
                                <div>
                                    <h3 className="font-serif text-2xl text-[var(--ibf-text)] leading-tight">
                                        {s.name}
                                    </h3>
                                    <div className="text-sm text-[var(--ibf-text-dim)] mt-1">
                                        {s.title} · {s.org}
                                    </div>
                                </div>
                                <ArrowUpRight className="w-5 h-5 text-[var(--ibf-text-dim)] group-hover:text-[var(--ibf-gold)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                            </div>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
}
