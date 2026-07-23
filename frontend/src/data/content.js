// ============================================================
// IBF BU — Content & Event Metadata
// ============================================================

export const EVENT = {
    club: "IBF BU",
    clubLong: "Indian Blockchain Fraternity — Bennett University",
    title: "The Blockchain Summit 2026",
    edition: "Edition 04 · MMXXVI",
    startDate: "April 6, 2026",
    endDate: "April 11, 2026",
    dateRange: "APRIL 6 — 11, 2026",
    location: "Bennett University, Greater Noida",
    tagline:
        "Six days. One campus. A convergence of builders, cryptographers, founders and the students shaping the next decade of decentralised trust.",
};

export const NAV = [
    { label: "Manifesto", href: "#manifesto" },
    { label: "Speakers", href: "#speakers" },
    { label: "Roadmap", href: "#roadmap" },
    { label: "Sponsors", href: "#sponsors" },
    { label: "Contact", href: "#footer" },
];

// Chapters shown as numbered manifesto blocks
export const MANIFESTO = [
    {
        n: "01",
        heading: "A club, not a classroom.",
        body:
            "IBF BU is a student-run society at Bennett University dedicated to blockchain, cryptography and the crafts adjacent to them. We convene builders, not spectators.",
    },
    {
        n: "02",
        heading: "Rigor over hype.",
        body:
            "We study primitives — zero-knowledge, consensus, MEV, tokenised markets — with the seriousness of a research group and the taste of a design studio.",
    },
    {
        n: "03",
        heading: "For the next decade.",
        body:
            "This summit is our invitation to every student on campus: come argue, prototype, and leave with a network that will outlast the semester.",
    },
];

// 6 Speakers with real profiles and fallback support
export const SPEAKERS = [
    {
        id: 1,
        name: "Harsh Vardhan Singh",
        title: "Protocol Engineer & Keynote",
        org: "IBF BU",
        bio: "Exploring zero-knowledge architectures, rollup scalability and decentralized consensus models.",
        img: "/speakers/HarshVardhanSingh.jpeg",
        link: "#",
    },
    {
        id: 2,
        name: "Khushi Panwar",
        title: "Ecosystem & Research Lead",
        org: "Bennett University",
        bio: "Driving developer adoption, cryptography workshops and Web3 research initiatives.",
        img: "/speakers/KhushiPanwar.jpeg",
        link: "#",
    },
    {
        id: 3,
        name: "Mohit Bhat",
        title: "Smart Contract Architect",
        org: "Glider Labs",
        bio: "Specializing in EVM security, formal verification, and gas-optimized protocol primitives.",
        img: "/speakers/MohitBhat.jpeg",
        link: "#",
    },
    {
        id: 4,
        name: "Shubham Shakti",
        title: "Zero-Knowledge Researcher",
        org: "ZkVerify",
        bio: "Advancing succinct proof systems, client-side proving, and verifiable computing stack.",
        img: "/speakers/ShubhamShakti.jpeg",
        link: "#",
    },
    {
        id: 5,
        name: "Aditi Sharma",
        title: "Summit Director & President",
        org: "IBF BU",
        bio: "Leading campus blockchain initiatives, builder incubator programs and national hacker summits.",
        img: "/speakers/658047263_18072423872650742_4581911338160892901_n..jpeg",
        link: "#",
    },
    {
        id: 6,
        name: "Tanu Somani",
        title: "Vice President & Program Lead",
        org: "IBF BU",
        bio: "Curating technical tracks, keynote sessions, and hackathon mentorship networks.",
        img: "/speakers/659222145_18072306626650742_6310661060333571495_n..jpeg",
        link: "#",
    },
];

// Actual gallery images in /public/gallery/
const GALLERY_FILES = [
    "571945352_18054223250650742_3449312264545222380_n..jpeg",
    "658187151_18072423863650742_8803055757117129480_n..jpeg",
    "659884568_18072306605650742_6661204118383875525_n..jpeg",
    "660125803_18072306584650742_3562858678228635836_n..jpeg",
    "660450491_18072423899650742_3103614184452307260_n..jpeg",
    "661758565_18072742457650742_7863766603858718422_n..jpeg",
    "662879995_18072742448650742_6778170209477902680_n..jpeg",
    "669649715_18072591098650742_3104372451536619593_n..jpeg",
    "669704603_18072591131650742_8337518998101120603_n..jpeg",
    "670275082_18072742430650742_307762295674597530_n..jpeg",
    "670293589_18072591086650742_1257628872057632107_n..jpeg",
    "instagrab_1784786856691.jpeg",
];

export const GALLERY = GALLERY_FILES.map((filename, i) => ({
    id: i + 1,
    src: `/gallery/${filename}`,
    alt: `IBF BU moment ${i + 1}`,
}));

export const GALLERY_ROW_2 = GALLERY;

// April 6 – April 11 Programme Roadmap
export const ROADMAP = [
    { day: "Day 01", date: "April 6, 2026", title: "Opening Keynote & Genesis", body: "Kickoff ceremony, summit orientation, and inaugural addresses on decentralized state machines." },
    { day: "Day 02", date: "April 7, 2026", title: "Zero-Knowledge & Primitives", body: "Deep dive into SNARKs, STARKs, proof aggregation, and practical zk-VM implementations." },
    { day: "Day 03", date: "April 8, 2026", title: "Smart Contract Engineering", body: "EVM internals, formal security auditing, gas optimization, and cross-chain messaging." },
    { day: "Day 04", date: "April 9, 2026", title: "MEV & Consensus Architecture", body: "Analyzing block space dynamics, proposer-builder separation, and distributed validator tech." },
    { day: "Day 05", date: "April 10, 2026", title: "24-Hour Campus Hackathon", body: "Non-stop building sprint across DeFi, ZK identity, and privacy-preserving primitives." },
    { day: "Day 06", date: "April 11, 2026", title: "Demo Day & Closing Ceremony", body: "Project showcases, jury evaluations, awards, and networking dinner with ecosystem leaders." },
];

// Sponsors — matching filenames in /public/sponsors/
export const SPONSORS = [
    { name: "ZkVerify", tier: "Presenting Partner", logo: "/sponsors/zkVerify.png", link: "https://zkverify.io" },
    { name: "Glider Labs", tier: "Innovation Partner", logo: "/sponsors/GliderLabs.jpeg", link: "#" },
];

// Council contacts
export const TEAM = [
    { role: "President", name: "Aditi Sharma", instagram: "https://instagram.com/aditi_sh_156", handle: "@aditi_sh_156" },
    { role: "Vice President", name: "Tanu Somani", instagram: "https://instagram.com/ibf.bu", handle: "@tanu_somani" },
    { role: "Joint Secretary", name: "Hemesh Kanyal, Anshita Varshney", instagram: "https://instagram.com/ibf.bu", handle: "@ibf.bu" },
];

export const SOCIALS = {
    email: "ibf@bennett.edu.in",
    instagram: "https://www.instagram.com/ibf.bu/",
    linkedin: "https://www.linkedin.com/company/indian-blockchain-fraternity/",
};

export const ADDRESS = {
    line: "Bennett University, Tech Zone, Greater Noida, Uttar Pradesh, India, 201310",
    mapEmbed:
        "https://www.google.com/maps?q=Bennett%20University%20Greater%20Noida&output=embed",
};
