import { useEffect, useState } from "react";
import { NAV } from "../../data/content";

export default function Nav() {
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "py-3" : "py-6"
                }`}
            data-testid="site-nav"
        >
            <div
                className={`mx-auto max-w-7xl px-6 md:px-10 flex items-center justify-between ${scrolled ? "ibf-glass rounded-full py-2 px-4 md:px-6" : ""
                    } transition-all duration-500`}
            >
                <a
                    href="#top"
                    className="flex items-center gap-3 ibf-gold-ring"
                    data-testid="nav-logo-link"
                >
                    <img
                        src="/logo.png"
                        alt="IBF BU"
                        onError={(e) => {
                            e.currentTarget.style.display = "none";
                            e.currentTarget.nextSibling.style.display = "flex";
                        }}
                        className="h-9 w-9 rounded-full object-cover border border-[var(--ibf-border-gold)]"
                    />
                    <span
                        style={{ display: "none" }}
                        className="h-9 w-9 rounded-full items-center justify-center border border-[var(--ibf-border-gold)] font-serif text-[var(--ibf-gold)]"
                    >
                        i
                    </span>
                    <div className="leading-none">
                        <div className="font-serif text-lg tracking-tight text-[var(--ibf-text)]">
                            IBF <span className="text-[var(--ibf-gold)]">·</span> BU
                        </div>
                        <div className="eyebrow-dim mt-1" style={{ fontSize: "0.55rem" }}>
                            Est. Bennett Univ.
                        </div>
                    </div>
                </a>

                <nav className="hidden md:flex items-center gap-8">
                    {NAV.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            className="text-sm text-[var(--ibf-text-dim)] hover:text-[var(--ibf-gold)] transition-colors ibf-gold-ring"
                            data-testid={`nav-link-${item.label.toLowerCase()}`}
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>

                <a
                    href="#roadmap"
                    className="hidden md:inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] border border-[var(--ibf-border-gold)] text-[var(--ibf-gold)] rounded-full px-4 py-2 hover:bg-[var(--ibf-gold-muted)] transition-colors ibf-gold-ring"
                    data-testid="nav-cta-register"
                >
                    April 6 — 11
                    <span className="w-1 h-1 rounded-full bg-[var(--ibf-gold)]" />
                </a>
            </div>
        </header>
    );
}
