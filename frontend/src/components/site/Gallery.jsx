import Marquee from "react-fast-marquee";
import { motion } from "framer-motion";
import { GALLERY_ROW_2 } from "../../data/content";

const ease = [0.16, 1, 0.3, 1];

// Fallback Unsplash images (event / dark) used when local files are missing.
const FALLBACK = [
    "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=900&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=900&q=80&auto=format&fit=crop",
    "https://images.pexels.com/photos/3122799/pexels-photo-3122799.jpeg?auto=compress&cs=tinysrgb&w=900",
    "https://images.pexels.com/photos/26447525/pexels-photo-26447525.jpeg?auto=compress&cs=tinysrgb&w=900",
    "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=900&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=900&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=900&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1560523159-4a9692d222f8?w=900&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=900&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=900&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=900&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1522158637959-30385a09e0da?w=900&q=80&auto=format&fit=crop",
];

const Frame = ({ item, i, aspect = "aspect-[3/4]" }) => (
    <div
        className={`frame ${aspect} w-[240px] md:w-[300px] shrink-0`}
        data-testid={`gallery-frame-${item.id}`}
    >
        <img
            src={item.src}
            alt={item.alt}
            onError={(e) => {
                e.currentTarget.src = FALLBACK[i % FALLBACK.length];
            }}
            loading="lazy"
        />
        <div className="absolute inset-x-0 bottom-0 p-3 flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[var(--ibf-text)] bg-gradient-to-t from-[rgba(6,9,19,0.85)] to-transparent">
            <span className="text-[var(--ibf-gold)]">
                №{String(item.id).padStart(2, "0")}
            </span>
            <span className="opacity-70">IBF · BU</span>
        </div>
    </div>
);

export default function Gallery() {
    const row1 = GALLERY_ROW_2.slice(0, 6);
    const row2 = GALLERY_ROW_2.slice(6, 12);

    return (
        <section
            id="gallery"
            className="relative py-28 md:py-40 overflow-hidden"
            data-testid="gallery-section"
        >
            <div className="mx-auto max-w-7xl px-6 md:px-10 mb-16">
                <div className="flex items-end justify-between flex-wrap gap-6">
                    <div>
                        <div className="eyebrow mb-4">— Archive</div>
                        <h2 className="h-display text-4xl md:text-5xl lg:text-6xl text-[var(--ibf-text)]">
                            Chapters, in{" "}
                            <em className="italic text-[var(--ibf-gold)]">light.</em>
                        </h2>
                    </div>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease }}
                        className="text-[var(--ibf-text-dim)] max-w-md text-sm md:text-base"
                    >
                        A living archive of the moments that made IBF BU. Twelve frames.
                        Infinite loop.
                    </motion.p>
                </div>
            </div>

            {/* Row 1 — L→R */}
            <Marquee gradient={false} speed={40} pauseOnHover>
                <div className="flex gap-6 pr-6">
                    {row1.map((item, i) => (
                        <Frame key={`a-${item.id}`} item={item} i={i} aspect="aspect-[3/4]" />
                    ))}
                </div>
            </Marquee>

            <div className="h-6" />

            {/* Row 2 — R→L, slightly slower */}
            <Marquee gradient={false} speed={28} direction="right" pauseOnHover>
                <div className="flex gap-6 pr-6">
                    {row2.map((item, i) => (
                        <Frame
                            key={`b-${item.id}`}
                            item={item}
                            i={i + 6}
                            aspect="aspect-[4/3]"
                        />
                    ))}
                </div>
            </Marquee>

            <div className="mx-auto max-w-7xl px-6 md:px-10 mt-16 flex items-center gap-4 text-xs uppercase tracking-[0.24em] text-[var(--ibf-text-faint)]">
                <span className="w-2 h-2 rounded-full bg-[var(--ibf-gold)] animate-pulse" />
                Twelve moments · Auto-scrolling · Hover to pause
            </div>
        </section>
    );
}
