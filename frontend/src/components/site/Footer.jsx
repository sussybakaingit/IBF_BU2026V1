import { Instagram, Linkedin, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { TEAM, SOCIALS, ADDRESS, EVENT } from "../../data/content";

export default function Footer() {
    return (
        <footer
            id="footer"
            className="relative pt-24 md:pt-40 pb-10 border-t border-[var(--ibf-border)]"
            data-testid="site-footer"
        >
            <div className="mx-auto max-w-7xl px-6 md:px-10">
                {/* Big signoff */}
                <div className="mb-16 md:mb-24">
                    <div className="eyebrow mb-4">— Contact</div>
                    <h2 className="h-display text-5xl md:text-7xl lg:text-8xl text-[var(--ibf-text)] leading-[0.95]">
                        Come <em className="italic text-[var(--ibf-gold)]">build</em> with
                        us.
                    </h2>
                </div>

                {/* Bottom grid: Map (left) + Team + Socials */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    {/* Map — bottom left */}
                    <div className="lg:col-span-5" data-testid="footer-map">
                        <div className="eyebrow-dim mb-3">— Location</div>
                        <div className="ibf-glass rounded-sm overflow-hidden">
                            <div className="relative aspect-[4/3]">
                                <iframe
                                    title="Bennett University Map"
                                    src={ADDRESS.mapEmbed}
                                    className="absolute inset-0 w-full h-full"
                                    style={{
                                        border: 0,
                                        filter: "invert(0.92) hue-rotate(180deg) saturate(0.35) brightness(0.9) contrast(1.1)",
                                    }}
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                            </div>
                            <div className="p-5 flex items-start gap-3 border-t border-[var(--ibf-border)]">
                                <MapPin className="w-4 h-4 text-[var(--ibf-gold)] mt-1 shrink-0" />
                                <div className="text-sm text-[var(--ibf-text-dim)] leading-relaxed">
                                    {ADDRESS.line}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Team & socials */}
                    <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-10">
                        <div>
                            <div className="eyebrow-dim mb-6">— The Council</div>
                            <ul className="space-y-6">
                                {TEAM.map((p) => (
                                    <li
                                        key={p.role}
                                        className="pb-6 border-b border-[var(--ibf-border)]"
                                        data-testid={`team-${p.role.toLowerCase().replace(/\s+/g, "-")}`}
                                    >
                                        <div className="eyebrow-dim mb-1" style={{ color: "var(--ibf-gold)" }}>
                                            {p.role}
                                        </div>
                                        <div className="font-serif text-2xl text-[var(--ibf-text)]">
                                            {p.name}
                                        </div>
                                        <a
                                            href={p.instagram}
                                            target="_blank"
                                            rel="noreferrer noopener"
                                            className="link-gold text-sm mt-2 inline-flex"
                                        >
                                            <Instagram className="w-4 h-4" />
                                            {p.handle}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <div className="eyebrow-dim mb-6">— IBF · BU</div>
                            <div className="space-y-4">
                                <a
                                    href={`mailto:${SOCIALS.email}`}
                                    className="link-gold text-base"
                                    data-testid="footer-email"
                                >
                                    <Mail className="w-4 h-4" /> {SOCIALS.email}
                                </a>
                                <div className="ibf-hairline" />
                                <div className="eyebrow-dim">— Follow</div>
                                <div className="flex items-center gap-3">
                                    <a
                                        href={SOCIALS.instagram}
                                        target="_blank"
                                        rel="noreferrer noopener"
                                        className="w-11 h-11 rounded-full border border-[var(--ibf-border-gold)] flex items-center justify-center hover:bg-[var(--ibf-gold-muted)] transition-colors ibf-gold-ring"
                                        data-testid="footer-social-instagram"
                                        aria-label="Instagram"
                                    >
                                        <Instagram className="w-4 h-4 text-[var(--ibf-gold)]" />
                                    </a>
                                    <a
                                        href={SOCIALS.linkedin}
                                        target="_blank"
                                        rel="noreferrer noopener"
                                        className="w-11 h-11 rounded-full border border-[var(--ibf-border-gold)] flex items-center justify-center hover:bg-[var(--ibf-gold-muted)] transition-colors ibf-gold-ring"
                                        data-testid="footer-social-linkedin"
                                        aria-label="LinkedIn"
                                    >
                                        <Linkedin className="w-4 h-4 text-[var(--ibf-gold)]" />
                                    </a>
                                </div>

                                <div className="ibf-hairline mt-8" />
                                <a
                                    href="#top"
                                    className="link-gold text-sm mt-4 inline-flex"
                                    data-testid="footer-back-to-top"
                                >
                                    Back to top
                                    <ArrowUpRight className="w-4 h-4" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom hairline row */}
                <div className="ibf-hairline mt-20 mb-6" />
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs uppercase tracking-[0.28em] text-[var(--ibf-text-faint)]">
                    <div>© MMXXVI · {EVENT.clubLong}</div>
                    <div>Crafted for the summit · April 6 — 11, 2026</div>
                    <div>All rights reserved</div>
                </div>
            </div>
        </footer>
    );
}
