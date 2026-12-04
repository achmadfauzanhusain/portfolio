'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger)
}

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

const prefersReduced = () =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---------- Data ---------- */

const NAV = [
    { label: 'Problem', href: '#problem' },
    { label: 'Focus', href: '#focus' },
    { label: 'How it works', href: '#how-it-works' },
    { label: 'Governance', href: '#governance' },
    { label: 'Security', href: '#security' },
    { label: 'FAQ', href: '#faq' },
]

const HEADLINE = 'Quantum-safe, funded by community'.split(' ')

const STANDARDS = ['ML-KEM', 'ML-DSA', 'SLH-DSA']

const MARQUEE = [
    'Post-quantum cryptography',
    'ML-KEM',
    'ML-DSA',
    'SLH-DSA',
    'Crypto-agility',
    'Formal verification',
    'Side-channel testing',
    'Open source',
]

const AT_RISK = ['RSA', 'ECDSA', 'BLS']

const ICONS = {
    funding: 'M3 14l4-4 3 3 6-7M12 6h4v4',
    council:
        'M7 9a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM13.5 8a2 2 0 100-4 2 2 0 000 4zM2.5 16c0-2.5 2-4.5 4.5-4.5S11.5 13.5 11.5 16M12 12c.5-.3 1-.4 1.5-.4 2 0 3.5 1.6 3.5 3.9',
    support: 'M10 2.5l6 2.3v4.7c0 3.6-2.5 6-6 7.5-3.5-1.5-6-3.9-6-7.5V4.8l6-2.3zM7.5 10l1.8 1.8L12.8 8',
    code: 'M7 6L3 10l4 4M13 6l4 4-4 4M11.2 4.5l-2.4 11',
}

const SOLUTIONS = [
    {
        icon: 'funding',
        title: 'Early-stage funding',
        desc: 'Grants and seed rounds for post-quantum cryptography startups, focused on web3 infrastructure and enterprise security.',
    },
    {
        icon: 'council',
        title: 'Technical Council',
        desc: 'Cryptographers and security engineers assess the technical feasibility of every proposal, so decisions do not rest on token votes alone.',
    },
    {
        icon: 'support',
        title: 'Post-investment support',
        desc: 'Independent audits, network access, and go-to-market help for funded startups.',
    },
    {
        icon: 'code',
        title: 'Open source commitment',
        desc: 'Funded projects are encouraged to release their core components openly so the community can verify them.',
    },
]

const FOCUS = [
    {
        id: 'blockchain',
        tab: 'PQC for blockchain',
        title: 'Protect chains from elliptic-curve risk',
        desc: 'Quantum-resistant signature schemes for L1/L2 networks, wallets, bridges, and ZK proofs.',
        items: ['L1 and L2', 'Wallets', 'Bridges', 'ZK proofs'],
    },
    {
        id: 'infra',
        tab: 'Cryptographic infrastructure',
        title: 'The foundation everyone builds on',
        desc: 'Libraries, HSMs, PKI, and crypto-agility tooling so algorithms can be swapped without rebuilding systems.',
        items: ['Libraries', 'HSM', 'PKI', 'Crypto-agility tooling'],
    },
    {
        id: 'enterprise',
        tab: 'Enterprise security',
        title: 'Migration for the most exposed sectors',
        desc: 'Quantum risk assessment tools and migration services for finance and government.',
        items: ['Quantum risk assessment', 'Migration services', 'Financial sector', 'Government'],
    },
    {
        id: 'audit',
        tab: 'Audit and verification',
        title: 'Implementations that are actually tested',
        desc: 'Implementation testing, side-channel detection, and formal verification.',
        items: ['Implementation testing', 'Side-channel detection', 'Formal verification'],
    },
]

const STEPS = [
    { title: 'Proposal submitted', desc: 'Startups submit a proposal and technical documents.' },
    { title: 'Technical due diligence', desc: 'The Technical Council assesses the team, idea, and feasibility.' },
    { title: 'Member vote', desc: 'DAO members vote on proposals that pass review.' },
    { title: 'Milestone funding', desc: 'Funds are released in stages after each verified milestone.' },
    { title: 'Open reporting', desc: 'Results are reported transparently on-chain and in periodic reports.' },
]

const JOURNEYS = {
    investor: {
        label: 'Investor / DAO member',
        steps: [
            'Connect a wallet, then buy or stake tokens to gain voting rights.',
            'Browse proposals on the dashboard: summary, team, Technical Council assessment, and milestones.',
            'Vote directly or delegate to a member you trust.',
            'Track your portfolio in real time: funds released, milestone progress, and outcomes.',
            'Claim profit share when a startup exits or generates revenue.',
        ],
    },
    startup: {
        label: 'Startup',
        steps: [
            'Submit a proposal and technical documents.',
            'Pass Technical Council due diligence, then a community vote.',
            'Receive staged funding per verified milestone, plus access to audits and the network.',
        ],
    },
}

const GOV_ROWS = [
    { label: 'Expert technical assessment', note: 'The Technical Council reviews before any vote' },
    { label: 'Expertise weighting in decisions', note: 'Combined with community votes' },
    { label: 'Vote delegation', note: 'To members you trust' },
    { label: 'Staged fund release', note: 'Per verified milestone' },
    { label: 'Flash loan voting defense', note: 'Plus a minimum quorum' },
]

const FLOW = ['Transaction proposed', 'Multisig approves', '48-72h timelock', 'Community can cancel', 'Executed']

const TREASURY = [
    { title: 'Multisig, e.g. 4 of 7', desc: 'No single person can move funds. Signers are independent and geographically distributed.' },
    { title: '48-72 hour timelock', desc: 'Large transactions are held first, so the community can detect and cancel suspicious ones.' },
    { title: 'Milestone-based release', desc: 'Losses from a single failed startup are limited to the stage in progress.' },
    { title: 'Spending caps', desc: 'Limits per proposal and per period.' },
    { title: 'Governance protection', desc: 'Minimum quorum and defenses against governance attacks such as flash loan voting.' },
    { title: 'On-chain transparency', desc: 'Every balance and transaction is publicly verifiable at any time.' },
]

const AUDITS = [
    {
        title: 'Treasury smart contract audit',
        badge: 'Code audit',
        points: ['At least two independent audits from different firms before launch', 'Ongoing bug bounty'],
    },
    {
        title: 'Portfolio implementation audit',
        badge: 'Code audit',
        points: [
            'NIST conformance, side-channel detection, code review, and formal verification',
            'Performed by external parties independent of the DAO',
            'Independence rules: to be defined',
        ],
    },
    {
        title: 'Technical Council due diligence',
        badge: 'Not a code audit',
        points: ['Assessment of the idea, team, and feasibility before investment'],
    },
]

const REVENUE = [
    { title: 'Equity or tokens', desc: 'Returns at exit or acquisition of portfolio startups.' },
    { title: 'Profit share', desc: 'License or revenue share from portfolio startups.' },
    { title: 'Service fees', desc: 'Services such as audits and migration consulting.' },
]

const PENDING = [
    'Treasury size and check size per startup',
    'Technical Council members and founding team',
    'Time from proposal to decision and first funding',
    'Milestone verifiers, and how Council weight is combined with token votes',
    'Jurisdiction and legal entity (tokens with profit rights need legal counsel review)',
    'PQC signature support on the chosen chain',
]

const FAQ = [
    {
        q: 'Can one person move treasury funds?',
        a: 'No. The treasury uses a multisig (for example 4 of 7) with independent, geographically distributed signers. Large transactions also pass through a 48-72 hour timelock so the community can review them.',
    },
    {
        q: 'Is the Technical Council assessment the same as a code audit?',
        a: 'No. The Council assesses the idea, team, and feasibility before investment. Implementation audits are performed by external parties independent of the DAO.',
    },
    {
        q: 'How does the DAO reduce whale dominance and voter apathy?',
        a: 'Decisions use a hybrid mechanism: community votes, Technical Council expertise weighting, and delegation. A minimum quorum and defenses against flash loan voting add further protection.',
    },
    {
        q: 'How are startups funded?',
        a: 'In stages, after each verified milestone. Spending caps per proposal and per period also mean one failed startup cannot drain the treasury.',
    },
    {
        q: 'When will the treasury use quantum-resistant keys?',
        a: 'Gradually. The treasury will be the first user of PQC signature schemes once they are available on the chain in use.',
    },
]

/* Deterministic decoration data (same on server and client, so no hydration mismatch) */
const round1 = (n) => Math.round(n * 10) / 10
const frac = (n) => n - Math.floor(n)

const STARS = Array.from({ length: 44 }, (_, i) => ({
    x: round1(frac(Math.sin(i * 12.9898) * 43758.5453) * 100),
    y: round1(frac(Math.sin(i * 78.233) * 12345.6789) * 55),
    s: round1(1 + frac(Math.sin(i * 39.425) * 9876.54) * 1.4),
    o: round1(0.25 + frac(Math.sin(i * 7.77) * 5432.1) * 0.6),
}))

/* Surface features spread around the FULL circle (polar coordinates), so when the
   planet spins there is always something rolling into view.
   x / y are percentages of the circle box, a is the angle in degrees, s is a 0-1 size seed,
   and d is how deep (in % of the box) the feature sits below the rim. */
const polar = (seed, count, dMin, dMax) =>
    Array.from({ length: count }, (_, i) => {
        const a = (i / count) * 360 + frac(Math.sin((i + seed) * 12.9898) * 43758.5453) * (360 / count) * 0.8
        const d = dMin + frac(Math.sin((i + seed) * 78.233) * 12345.6789) * (dMax - dMin)
        const rad = (a * Math.PI) / 180
        return {
            x: round1(50 + (50 - d) * Math.sin(rad)),
            y: round1(50 - (50 - d) * Math.cos(rad)),
            a: round1(a),
            s: round1(frac(Math.sin((i + seed) * 39.425) * 9876.54) * 10) / 10,
        }
    })

const LAND = polar(3, 22, 2, 12) /* big, soft land masses */
const CLOUDS = polar(11, 16, 1.2, 7) /* thin cloud streaks */
const DOTS = polar(29, 44, 2, 11) /* glowing network nodes */

/* ---------- Small pieces ---------- */

const Check = ({ className = 'w-4 h-4' }) => (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <path d="M4 10.5l4 4 8-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
)

const Cross = ({ className = 'w-4 h-4' }) => (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
)

const Icon = ({ name, className = 'h-5 w-5' }) => (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <path d={ICONS[name]} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
)

const Logo = () => (
    <span className="group flex items-center gap-2 text-lg font-semibold tracking-tight text-white">
        <svg
            viewBox="0 0 24 24"
            className="h-6 w-6 text-indigo-400 transition-transform duration-700 ease-out group-hover:rotate-[360deg]"
            fill="none"
            aria-hidden="true"
        >
            <path d="M12 2.5l8 3.2v6c0 5-3.4 8.3-8 9.8-4.6-1.5-8-4.8-8-9.8v-6l8-3.2z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            <path d="M9 12l2.2 2.2L15.5 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Qadence
    </span>
)

const Section = ({ id, title, desc, children, className = '' }) => (
    <section id={id} className={`mx-auto w-full max-w-6xl px-5 py-20 md:py-28 ${className}`}>
        <div data-reveal className="max-w-2xl">
            <h2 className="text-3xl font-medium leading-tight tracking-tight text-white md:text-5xl">{title}</h2>
            {desc && <p className="mt-4 text-lg leading-relaxed text-slate-400">{desc}</p>}
        </div>
        <div className="mt-12">{children}</div>
    </section>
)

/* Card: scroll reveal, GSAP lift on hover, and a cursor spotlight (handled in the page effect) */
const Card = ({ children, className = '' }) => (
    <div
        data-reveal
        data-hover
        data-spot
        className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-indigo-400/40 hover:bg-white/[0.05] ${className}`}
    >
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
                background:
                    'radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(99,102,241,0.14), transparent 45%)',
            }}
        />
        {children}
    </div>
)

/* Planet horizon: the glowing curved edge of a planet, as in the hero reference.
   The circle starts 80px below the top of the box so its outer glow is not clipped. */
const Horizon = ({ id, className = '', dots = false }) => (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden ${className}`}>
        <div data-planet={id} className="absolute inset-0">
            <div data-glow className="absolute left-1/2 top-12 h-48 w-[80%] -translate-x-1/2 rounded-[100%] bg-indigo-500/25 blur-3xl" />
            <div
                className="absolute left-1/2 top-20 aspect-square w-[220%] -translate-x-1/2 rounded-full"
                style={{
                    background:
                        'radial-gradient(ellipse 60% 14% at 50% 0%, rgba(129,140,248,0.5), transparent 70%), radial-gradient(circle at 50% 0%, #161a44 0%, #0a0c24 30%, #06060d 60%)',
                    boxShadow:
                        '0 -1px 0 0 rgba(199,210,254,0.9), 0 -6px 30px 2px rgba(129,140,248,0.6), 0 -30px 120px 20px rgba(99,102,241,0.35), inset 0 10px 50px rgba(129,140,248,0.55)',
                }}
            >
                <div className="absolute inset-0 overflow-hidden rounded-full">
                    {/* Layer 1: land masses and network nodes, the slow spin */}
                    <div data-spin="170" className="absolute inset-0">
                        {LAND.map((p, i) => (
                            <span
                                key={i}
                                className="absolute rounded-full bg-indigo-300/[0.12] blur-3xl"
                                style={{
                                    left: `${p.x}%`,
                                    top: `${p.y}%`,
                                    width: `${8 + p.s * 9}%`,
                                    height: `${2.2 + p.s * 2.4}%`,
                                    transform: `translate(-50%, -50%) rotate(${p.a}deg)`,
                                }}
                            />
                        ))}
                        {dots &&
                            DOTS.map((p, i) => (
                                <span
                                    key={i}
                                    data-dot
                                    className="absolute h-[3px] w-[3px] rounded-full bg-indigo-200 shadow-[0_0_8px_2px_rgba(165,180,252,0.9)]"
                                    style={{ left: `${p.x}%`, top: `${p.y}%` }}
                                />
                            ))}
                    </div>
                    {/* Layer 2: clouds, spinning a little faster for depth */}
                    <div data-spin="105" className="absolute inset-0">
                        {CLOUDS.map((p, i) => (
                            <span
                                key={i}
                                className="absolute rounded-full bg-slate-100/[0.12] blur-xl"
                                style={{
                                    left: `${p.x}%`,
                                    top: `${p.y}%`,
                                    width: `${6 + p.s * 8}%`,
                                    height: `${0.9 + p.s * 1}%`,
                                    transform: `translate(-50%, -50%) rotate(${p.a}deg)`,
                                }}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
)

/* ---------- Product preview (static illustration) ---------- */

const MILESTONES = [
    { label: 'Specification and threat model', status: 'done' },
    { label: 'Reference implementation', status: 'done' },
    { label: 'External side-channel review', status: 'active' },
    { label: 'Open source release', status: 'pending' },
]

const ProductPreview = () => (
    <div data-mockup className="relative mx-auto w-full max-w-5xl [perspective:1400px]">
        <div className="absolute -inset-x-10 -top-10 bottom-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.25),transparent_65%)]" />
        <div data-mockup-inner className="overflow-hidden rounded-3xl border border-white/10 bg-[#0e0e1a] shadow-2xl shadow-indigo-950/50">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="ml-3 text-xs text-slate-500">Proposal dashboard</span>
            </div>

            <div className="grid gap-px bg-white/10 md:grid-cols-5">
                <div className="bg-[#0e0e1a] p-6 text-left md:col-span-3">
                    <span className="rounded-full border border-indigo-400/30 bg-indigo-500/10 px-2.5 py-1 text-xs text-indigo-300">
                        Passed Council review
                    </span>
                    <h3 className="mt-4 text-lg font-medium text-white">ML-DSA signature library for wallets</h3>
                    <p className="mt-1 text-sm text-slate-400">Sample proposal showing how the dashboard works.</p>

                    <p className="mt-8 text-sm font-medium text-slate-300">Milestones</p>
                    <ul className="mt-3 space-y-2.5">
                        {MILESTONES.map((m) => (
                            <li key={m.label} className="flex items-center gap-3 text-sm">
                                <span
                                    className={`flex h-5 w-5 items-center justify-center rounded-full ${
                                        m.status === 'done'
                                            ? 'bg-emerald-500/20 text-emerald-400'
                                            : m.status === 'active'
                                            ? 'bg-indigo-500/20 text-indigo-300'
                                            : 'bg-white/5 text-slate-600'
                                    }`}
                                >
                                    {m.status === 'done' ? (
                                        <Check className="h-3 w-3" />
                                    ) : (
                                        <span className={`h-1.5 w-1.5 rounded-full ${m.status === 'active' ? 'animate-pulse bg-indigo-300' : 'bg-slate-600'}`} />
                                    )}
                                </span>
                                <span className={m.status === 'pending' ? 'text-slate-500' : 'text-slate-200'}>{m.label}</span>
                                <span className="ml-auto text-xs text-slate-500">
                                    {m.status === 'done' ? 'Verified' : m.status === 'active' ? 'In progress' : 'Pending'}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="bg-[#0e0e1a] p-6 text-left md:col-span-2">
                    <p className="text-sm font-medium text-slate-300">Technical Council assessment</p>
                    <ul className="mt-3 space-y-2 text-sm text-slate-400">
                        {['Team', 'Technical feasibility', 'Milestone plan'].map((c) => (
                            <li key={c} className="flex items-center justify-between rounded-xl border border-white/10 px-3 py-2 transition-colors hover:border-indigo-400/40 hover:bg-white/[0.04]">
                                {c}
                                <span className="flex items-center gap-1 text-emerald-400">
                                    <Check className="h-3.5 w-3.5" /> Feasible
                                </span>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-6 text-sm font-medium text-slate-300">Community vote</p>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                        <div data-bar className="h-full w-3/4 rounded-full bg-indigo-500" />
                    </div>
                    <p className="mt-2 text-xs text-slate-500">Sample data</p>
                </div>
            </div>
        </div>
        <p className="mt-3 text-center text-xs text-slate-500">Interface illustration with sample data.</p>
    </div>
)

/* ---------- Page ---------- */

const Qadence = () => {
    const root = useRef(null)
    const [focus, setFocus] = useState(FOCUS[0].id)
    const [journey, setJourney] = useState('investor')
    const [openFaq, setOpenFaq] = useState(0)
    const [menu, setMenu] = useState(false)
    const [active, setActive] = useState('')

    const activeFocus = FOCUS.find((f) => f.id === focus)

    /* Main animation setup. Everything is skipped when the visitor prefers reduced motion. */
    useIsoLayoutEffect(() => {
        const scope = root.current
        const mm = gsap.matchMedia()

        mm.add(
            '(prefers-reduced-motion: no-preference)',
            () => {
                const all = (sel) => gsap.utils.toArray(sel, scope)
                const one = (sel) => scope.querySelector(sel)

                /* 1. Hero intro: logo, headline words, copy, then the planet rises */
                const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })
                intro
                    .from(one('[data-hero-badge]'), { y: 20, opacity: 0, duration: 0.7 })
                    .from(all('[data-word]'), { yPercent: 115, duration: 0.9, stagger: 0.08, ease: 'power4.out' }, '-=0.4')
                    .from(all('[data-hero-fade]'), { y: 20, opacity: 0, duration: 0.7, stagger: 0.12 }, '-=0.5')

                gsap.fromTo(
                    one('[data-planet="hero"]'),
                    { yPercent: 35, opacity: 0 },
                    { yPercent: 0, opacity: 1, duration: 2.2, ease: 'power3.out' }
                )
                gsap.from(all('[data-star]'), { opacity: 0, duration: 1.6, stagger: { each: 0.03, from: 'random' } })

                /* 2. Ambient motion: twinkling stars and network nodes, drifting clouds, pulsing glow */
                gsap.to(all('[data-star]'), {
                    opacity: 0.1,
                    duration: 2,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut',
                    stagger: { each: 0.07, from: 'random' },
                })
                gsap.to(all('[data-dot]'), {
                    opacity: 0.2,
                    duration: 1.2,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut',
                    stagger: { each: 0.2, from: 'random' },
                })
                /* The planet spins: each surface layer rotates around the planet's centre */
                all('[data-spin]').forEach((el) => {
                    gsap.to(el, {
                        rotation: 360,
                        duration: Number(el.dataset.spin),
                        ease: 'none',
                        repeat: -1,
                        transformOrigin: '50% 50%',
                    })
                })
                gsap.to(all('[data-glow]'), { opacity: 0.45, duration: 3, ease: 'sine.inOut', repeat: -1, yoyo: true })

                /* 3. Planet sinks slowly as the hero scrolls away */
                gsap.to(one('[data-planet="hero"]'), {
                    y: 140,
                    ease: 'none',
                    scrollTrigger: { trigger: one('[data-hero]'), start: 'top top', end: 'bottom top', scrub: true },
                })

                /* 4. Dashboard tilts flat as it scrolls into view */
                gsap.fromTo(
                    one('[data-mockup-inner]'),
                    { rotateX: 16, scale: 0.92, transformOrigin: '50% 0%' },
                    {
                        rotateX: 0,
                        scale: 1,
                        ease: 'none',
                        scrollTrigger: { trigger: one('[data-mockup]'), start: 'top 95%', end: 'top 35%', scrub: true },
                    }
                )

                /* 5. Vote bar fills */
                gsap.fromTo(
                    one('[data-bar]'),
                    { scaleX: 0, transformOrigin: 'left center' },
                    {
                        scaleX: 1,
                        duration: 1.4,
                        ease: 'power3.out',
                        scrollTrigger: { trigger: one('[data-bar]'), start: 'top 92%' },
                    }
                )

                /* 6. Marquee of key terms */
                gsap.to(one('[data-marquee]'), { xPercent: -50, duration: 40, ease: 'none', repeat: -1 })

                /* 7. Problem section: connector line draws */
                gsap.fromTo(
                    one('[data-line]'),
                    { scaleX: 0, transformOrigin: 'left center' },
                    {
                        scaleX: 1,
                        duration: 1.2,
                        ease: 'power2.inOut',
                        scrollTrigger: { trigger: one('[data-line]'), start: 'top 88%' },
                    }
                )

                /* 8. How it works: progress line fills as you scroll through the steps */
                gsap.fromTo(
                    one('[data-steps-fill]'),
                    { scaleX: 0, transformOrigin: 'left center' },
                    {
                        scaleX: 1,
                        ease: 'none',
                        scrollTrigger: { trigger: one('[data-steps]'), start: 'top 75%', end: 'bottom 55%', scrub: true },
                    }
                )

                /* 9. Scroll reveal with stagger for everything marked data-reveal */
                gsap.set(all('[data-reveal]'), { opacity: 0, y: 36 })
                ScrollTrigger.batch(all('[data-reveal]'), {
                    start: 'top 90%',
                    once: true,
                    onEnter: (els) =>
                        gsap.to(els, {
                            opacity: 1,
                            y: 0,
                            duration: 0.8,
                            stagger: 0.09,
                            ease: 'power3.out',
                            overwrite: true,
                            clearProps: 'transform',
                        }),
                })

                /* 10. Treasury flow: highlight each step in turn while it is on screen */
                const nodes = all('[data-flow]')
                const flow = gsap.timeline({ repeat: -1, paused: true })
                nodes.forEach((n, i) => {
                    flow
                        .to(n, { backgroundColor: 'rgba(99,102,241,0.22)', borderColor: 'rgba(129,140,248,0.65)', color: '#ffffff', duration: 0.3 }, i * 0.9)
                        .to(n, { backgroundColor: 'rgba(99,102,241,0)', borderColor: 'rgba(255,255,255,0.1)', color: '#cbd5e1', duration: 0.4 }, i * 0.9 + 0.75)
                })
                flow.to({}, { duration: 0.6 })
                ScrollTrigger.create({
                    trigger: nodes[0],
                    start: 'top 85%',
                    end: 'bottom+=400 top',
                    onToggle: (self) => (self.isActive ? flow.play() : flow.pause()),
                })

                /* 11. Scroll progress bar */
                gsap.fromTo(
                    one('[data-progress]'),
                    { scaleX: 0 },
                    {
                        scaleX: 1,
                        ease: 'none',
                        transformOrigin: 'left center',
                        scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
                    }
                )

                /* 12. Navbar hides on scroll down, returns on scroll up */
                const header = one('[data-nav]')
                let hidden = false
                ScrollTrigger.create({
                    start: 0,
                    end: 'max',
                    onUpdate: (self) => {
                        const shouldHide = self.direction === 1 && self.scroll() > 240
                        if (shouldHide !== hidden) {
                            hidden = shouldHide
                            gsap.to(header, { yPercent: shouldHide ? -100 : 0, duration: 0.35, ease: 'power2.out', overwrite: true })
                        }
                    },
                })

                /* 13. Active nav link follows the section in view */
                NAV.forEach((n, i) => {
                    const el = one(n.href)
                    if (!el) return
                    ScrollTrigger.create({
                        trigger: el,
                        start: 'top 55%',
                        end: 'bottom 55%',
                        onToggle: (self) => self.isActive && setActive(n.href),
                        onLeaveBack: () => i === 0 && setActive(''),
                    })
                })

                /* 14. Delegated hover: lift, spotlight, magnetic buttons */
                const onOver = (e) => {
                    const el = e.target.closest?.('[data-hover]')
                    if (el && !el.contains(e.relatedTarget)) {
                        gsap.to(el, { y: -6, duration: 0.35, ease: 'power2.out', overwrite: 'auto' })
                    }
                }
                const onOut = (e) => {
                    const el = e.target.closest?.('[data-hover]')
                    if (el && !el.contains(e.relatedTarget)) {
                        gsap.to(el, { y: 0, duration: 0.45, ease: 'power2.out', overwrite: 'auto' })
                    }
                    const mag = e.target.closest?.('[data-magnetic]')
                    if (mag && !mag.contains(e.relatedTarget)) {
                        gsap.to(mag, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)', overwrite: 'auto' })
                    }
                }
                const onMove = (e) => {
                    const spot = e.target.closest?.('[data-spot]')
                    if (spot) {
                        const r = spot.getBoundingClientRect()
                        spot.style.setProperty('--mx', `${e.clientX - r.left}px`)
                        spot.style.setProperty('--my', `${e.clientY - r.top}px`)
                    }
                    const mag = e.target.closest?.('[data-magnetic]')
                    if (mag) {
                        const r = mag.getBoundingClientRect()
                        gsap.to(mag, {
                            x: (e.clientX - (r.left + r.width / 2)) * 0.25,
                            y: (e.clientY - (r.top + r.height / 2)) * 0.35,
                            duration: 0.3,
                            ease: 'power2.out',
                            overwrite: 'auto',
                        })
                    }
                }
                scope.addEventListener('mouseover', onOver)
                scope.addEventListener('mouseout', onOut)
                scope.addEventListener('mousemove', onMove)

                return () => {
                    scope.removeEventListener('mouseover', onOver)
                    scope.removeEventListener('mouseout', onOut)
                    scope.removeEventListener('mousemove', onMove)
                }
            },
            scope
        )

        return () => mm.revert()
    }, [])

    /* Focus tab content swaps in */
    const firstFocus = useRef(true)
    useIsoLayoutEffect(() => {
        if (firstFocus.current) {
            firstFocus.current = false
            return
        }
        if (prefersReduced()) return
        gsap.fromTo(
            gsap.utils.toArray('[data-focus-anim]', root.current),
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'power2.out', overwrite: true, clearProps: 'transform' }
        )
    }, [focus])

    /* Journey steps swap in */
    const firstJourney = useRef(true)
    useIsoLayoutEffect(() => {
        if (firstJourney.current) {
            firstJourney.current = false
            return
        }
        if (prefersReduced()) return
        gsap.fromTo(
            gsap.utils.toArray('[data-journey-anim]', root.current),
            { x: -20, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power2.out', overwrite: true, clearProps: 'transform' }
        )
    }, [journey])

    /* FAQ panels open and close smoothly */
    const firstFaq = useRef(true)
    useEffect(() => {
        if (firstFaq.current) {
            firstFaq.current = false
            return
        }
        const duration = prefersReduced() ? 0 : 0.45
        gsap.utils.toArray('[data-faq-panel]', root.current).forEach((panel, i) => {
            gsap.to(panel, { height: i === openFaq ? 'auto' : 0, duration, ease: 'power2.inOut', overwrite: true })
        })
    }, [openFaq])

    const navLink = (href) =>
        `relative text-slate-400 transition-colors hover:text-white after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:bg-indigo-400 after:transition-transform after:duration-300 hover:after:scale-x-100 ${
            active === href ? 'text-white after:scale-x-100' : 'after:scale-x-0'
        }`

    return (
        <main ref={root} className="min-h-screen scroll-smooth bg-[#07070f] text-slate-300 antialiased">
            {/* Scroll progress */}
            <div data-progress className="fixed left-0 top-0 z-[60] h-0.5 w-full origin-left scale-x-0 bg-indigo-400" />

            {/* Navbar */}
            <header data-nav className="sticky top-0 z-50 border-b border-white/10 bg-[#07070f]/70 backdrop-blur">
                <div className="mx-auto flex h-[72px] w-full max-w-6xl items-center justify-between px-5">
                    <div className="flex items-center gap-10">
                        <a href="#" aria-label="Qadence">
                            <Logo />
                        </a>
                        <nav className="hidden items-center gap-7 text-[15px] lg:flex">
                            {NAV.map((n) => (
                                <a key={n.href} href={n.href} className={navLink(n.href)}>
                                    {n.label}
                                </a>
                            ))}
                        </nav>
                    </div>
                    <a
                        href="#contact"
                        data-magnetic
                        className="hidden rounded-full bg-indigo-500 px-5 py-2.5 text-sm font-medium text-white transition-[background-color,box-shadow] duration-300 hover:bg-indigo-400 hover:shadow-[0_0_28px_rgba(99,102,241,0.55)] lg:block"
                    >
                        Get in touch
                    </a>
                    <button
                        type="button"
                        className="rounded-lg border border-white/10 p-2 text-slate-300 transition-colors hover:bg-white/5 lg:hidden"
                        onClick={() => setMenu((m) => !m)}
                        aria-expanded={menu}
                        aria-label="Open menu"
                    >
                        <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none">
                            <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                        </svg>
                    </button>
                </div>
                {menu && (
                    <div className="border-t border-white/10 px-5 py-4 lg:hidden">
                        <div className="flex flex-col gap-3 text-sm">
                            {NAV.map((n) => (
                                <a key={n.href} href={n.href} onClick={() => setMenu(false)} className="text-slate-300">
                                    {n.label}
                                </a>
                            ))}
                            <a href="#contact" onClick={() => setMenu(false)} className="mt-2 rounded-full bg-indigo-500 px-4 py-2.5 text-center font-medium text-white">
                                Get in touch
                            </a>
                        </div>
                    </div>
                )}
            </header>

            {/* Hero: logo, headline, and the glowing planet horizon */}
            <div
                data-hero
                className="relative z-0 flex min-h-[calc(100vh-72px)] flex-col items-center justify-center overflow-hidden px-5 pb-[48vh] pt-14 text-center"
            >
                <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                    {STARS.map((s, i) => (
                        <span
                            key={i}
                            data-star
                            className="absolute rounded-full bg-white"
                            style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, opacity: s.o }}
                        />
                    ))}
                </div>

                <div className="relative z-10 mx-auto max-w-4xl">
                    <span data-hero-badge className="inline-flex">
                        <Logo />
                    </span>

                    <h1 className="mt-6 text-5xl font-medium leading-[1.05] tracking-[-0.04em] text-white sm:text-6xl md:text-8xl">
                        {HEADLINE.map((w, i) => (
                            <span key={i}>
                                <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                                    <span data-word className="inline-block">
                                        {w}
                                    </span>
                                </span>{' '}
                            </span>
                        ))}
                    </h1>

                    <p data-hero-fade className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400 md:text-xl">
                        Qadence is a decentralized venture fund that backs post-quantum cryptography startups and research teams.
                    </p>
                    <div data-hero-fade className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                        <a
                            href="#problem"
                            data-magnetic
                            className="w-full rounded-full bg-indigo-500 px-8 py-3.5 text-base font-medium text-white transition-[background-color,box-shadow] duration-300 hover:bg-indigo-400 hover:shadow-[0_0_36px_rgba(99,102,241,0.6)] sm:w-auto"
                        >
                            Read the pitch
                        </a>
                        <a
                            href="#how-it-works"
                            data-magnetic
                            className="w-full rounded-full border border-white/15 px-8 py-3.5 text-base font-medium text-white transition-colors duration-300 hover:border-indigo-400/50 hover:bg-white/5 sm:w-auto"
                        >
                            See how it works
                        </a>
                    </div>
                    <p data-hero-fade className="mt-5 text-[15px] text-slate-500">
                        Community capital meets technical review by cryptographers.{' '}
                        <a href="#governance" className="text-slate-200 underline underline-offset-4 transition-colors hover:text-indigo-300">
                            Explore governance
                        </a>
                    </p>
                </div>

                <Horizon id="hero" dots className="h-[calc(46vh+80px)] min-h-[380px]" />
            </div>

            {/* Dashboard preview, overlapping the planet */}
            <section className="relative z-10 -mt-28 px-5 pb-10 md:-mt-44">
                <ProductPreview />
            </section>

            {/* Marquee */}
            <div data-reveal className="mt-16 border-y border-white/10 bg-white/[0.02] py-10">
                <p className="mx-auto max-w-xl px-5 text-center text-slate-400">
                    Focused on implementation and migration to the post-quantum standards already set by NIST.
                </p>
                <div className="mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
                    <div data-marquee className="flex w-max gap-12 pr-12">
                        {[...MARQUEE, ...MARQUEE].map((t, i) => (
                            <span key={i} className="whitespace-nowrap text-xl font-medium text-slate-500 transition-colors hover:text-white">
                                {t}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Problem */}
            <Section
                id="problem"
                title="The threat is here now, not later"
                desc="Almost all digital security relies on public-key algorithms. From blockchain transactions to banking systems, all of it is expected to be breakable by a sufficiently powerful quantum computer."
            >
                <div className="grid gap-5 md:grid-cols-5">
                    <Card className="md:col-span-3">
                        <h3 className="text-xl font-medium text-white">Harvest now, decrypt later</h3>
                        <p className="mt-2 text-slate-400">Data is collected today to be decrypted in the future. Anything that must stay secret for years is already at risk.</p>
                        <div className="mt-8 flex flex-col items-stretch gap-3 text-sm sm:flex-row sm:items-center">
                            <div className="flex-1 rounded-2xl border border-white/10 p-4">
                                <p className="text-slate-500">Today</p>
                                <p className="mt-1 text-white">Encrypted data is collected</p>
                            </div>
                            <div className="relative hidden h-px w-16 bg-white/10 sm:block">
                                <div data-line className="absolute inset-0 bg-indigo-400" />
                            </div>
                            <div className="flex-1 rounded-2xl border border-indigo-400/30 bg-indigo-500/10 p-4">
                                <p className="text-indigo-300">Later</p>
                                <p className="mt-1 text-white">Quantum computers decrypt it</p>
                            </div>
                        </div>
                    </Card>
                    <Card className="md:col-span-2">
                        <h3 className="text-xl font-medium text-white">Affected algorithms</h3>
                        <ul className="mt-4 space-y-2">
                            {AT_RISK.map((a) => (
                                <li key={a} className="flex items-center justify-between rounded-xl border border-white/10 px-4 py-2.5 text-sm transition-colors hover:border-red-400/40 hover:bg-red-500/5">
                                    <span className="font-medium text-white">{a}</span>
                                    <span className="text-red-400">Quantum-vulnerable</span>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-4 text-sm text-slate-400">
                            PQC standards exist, but the startups implementing them still lack early funding and access to experts who can judge their technical quality.
                        </p>
                    </Card>
                </div>
            </Section>

            {/* Solution */}
            <Section id="solution" title="Community capital, vetted by experts" desc="Four things that set our funding model apart.">
                <div className="grid gap-5 sm:grid-cols-2">
                    {SOLUTIONS.map((s) => (
                        <Card key={s.title}>
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300 transition-[transform,background-color,color] duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-indigo-500 group-hover:text-white">
                                <Icon name={s.icon} />
                            </div>
                            <h3 className="mt-5 text-xl font-medium text-white">{s.title}</h3>
                            <p className="mt-2 leading-relaxed text-slate-400">{s.desc}</p>
                        </Card>
                    ))}
                </div>
            </Section>

            {/* Focus (tabs) */}
            <Section id="focus" title="Investment focus areas" desc="Pick an area to see the kind of projects we look for.">
                <div data-reveal className="flex flex-wrap gap-2" role="tablist">
                    {FOCUS.map((f) => (
                        <button
                            key={f.id}
                            type="button"
                            role="tab"
                            aria-selected={focus === f.id}
                            onClick={() => setFocus(f.id)}
                            className={`rounded-full border px-5 py-2.5 text-sm transition-[background-color,border-color,color,transform] duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                                focus === f.id
                                    ? 'border-indigo-400 bg-indigo-500/15 text-white'
                                    : 'border-white/10 text-slate-400 hover:border-indigo-400/40 hover:text-white'
                            }`}
                        >
                            {f.tab}
                        </button>
                    ))}
                </div>
                <Card className="mt-6 grid gap-8 p-8 md:grid-cols-2">
                    <div>
                        <h3 data-focus-anim className="text-2xl font-medium text-white">
                            {activeFocus.title}
                        </h3>
                        <p data-focus-anim className="mt-3 leading-relaxed text-slate-400">
                            {activeFocus.desc}
                        </p>
                    </div>
                    <ul className="grid grid-cols-2 gap-3 self-start">
                        {activeFocus.items.map((i) => (
                            <li
                                key={i}
                                data-focus-anim
                                className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-200 transition-colors hover:border-indigo-400/40 hover:bg-indigo-500/10"
                            >
                                <Check className="h-4 w-4 shrink-0 text-indigo-400" /> {i}
                            </li>
                        ))}
                    </ul>
                </Card>
            </Section>

            {/* How it works */}
            <Section id="how-it-works" title="From proposal to funded" desc="Five stages, each one publicly trackable.">
                <div data-steps className="relative">
                    <div className="absolute left-9 right-9 top-9 hidden h-px bg-white/10 md:block">
                        <div data-steps-fill className="h-full w-full bg-indigo-400" />
                    </div>
                    <ol className="relative z-10 grid gap-4 md:grid-cols-5">
                        {STEPS.map((s, i) => (
                            <li
                                key={s.title}
                                data-reveal
                                data-hover
                                className="group rounded-3xl border border-white/10 bg-[#0d0d18] p-5 transition-colors duration-300 hover:border-indigo-400/40"
                            >
                                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1a1b4b] text-sm font-medium text-indigo-300 transition-colors duration-300 group-hover:bg-indigo-500 group-hover:text-white">
                                    {i + 1}
                                </span>
                                <h3 className="mt-4 font-medium text-white">{s.title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.desc}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </Section>

            {/* User experience */}
            <Section id="experience" title="The experience for each role" desc="Two roles, two flows.">
                <div data-reveal className="inline-flex rounded-full border border-white/10 bg-white/[0.03] p-1">
                    {Object.entries(JOURNEYS).map(([key, j]) => (
                        <button
                            key={key}
                            type="button"
                            onClick={() => setJourney(key)}
                            aria-pressed={journey === key}
                            className={`rounded-full px-5 py-2 text-sm transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                                journey === key ? 'bg-indigo-500 text-white' : 'text-slate-400 hover:text-white'
                            }`}
                        >
                            {j.label}
                        </button>
                    ))}
                </div>
                <ol data-reveal className="mt-6 space-y-3">
                    {JOURNEYS[journey].steps.map((s, i) => (
                        <li
                            key={s}
                            data-journey-anim
                            className="group flex gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-5 transition-colors duration-300 hover:border-indigo-400/40 hover:bg-white/[0.05]"
                        >
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-sm font-medium text-indigo-300 transition-colors duration-300 group-hover:bg-indigo-500 group-hover:text-white">
                                {i + 1}
                            </span>
                            <p className="leading-relaxed text-slate-300">{s}</p>
                        </li>
                    ))}
                </ol>
            </Section>

            {/* Governance */}
            <Section
                id="governance"
                title="Hybrid governance"
                desc="Community votes, Technical Council expertise weighting, and delegation. The goal is to reduce whale dominance and voter apathy."
            >
                <div data-reveal className="overflow-x-auto rounded-3xl border border-white/10">
                    <table className="w-full min-w-[640px] text-left text-sm">
                        <thead className="bg-white/[0.04] text-slate-400">
                            <tr>
                                <th className="px-5 py-4 font-medium">Aspect</th>
                                <th className="px-5 py-4 font-medium">Token-only DAO</th>
                                <th className="px-5 py-4 font-medium text-white">Qadence</th>
                            </tr>
                        </thead>
                        <tbody>
                            {GOV_ROWS.map((r) => (
                                <tr key={r.label} className="border-t border-white/10 transition-colors duration-300 hover:bg-indigo-500/[0.07]">
                                    <td className="px-5 py-4 text-slate-200">{r.label}</td>
                                    <td className="px-5 py-4">
                                        <Cross className="h-4 w-4 text-slate-600" />
                                        <span className="sr-only">No</span>
                                    </td>
                                    <td className="px-5 py-4">
                                        <span className="flex items-center gap-2">
                                            <Check className="h-4 w-4 text-emerald-400" />
                                            <span className="text-slate-400">{r.note}</span>
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Section>

            {/* Treasury security */}
            <Section
                id="security"
                title="Treasury security"
                desc="Community funds are protected in layers, from the signers to the cryptography itself."
            >
                <Card className="mb-5 flex flex-col items-stretch gap-4 p-6 md:flex-row md:items-center">
                    {FLOW.map((s, i, arr) => (
                        <div key={s} className="flex flex-1 items-center gap-4">
                            <div data-flow className="flex-1 rounded-2xl border border-white/10 px-4 py-3 text-center text-sm text-slate-300">
                                {s}
                            </div>
                            {i < arr.length - 1 && <div className="hidden h-px w-5 bg-white/20 md:block" />}
                        </div>
                    ))}
                </Card>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {TREASURY.map((t) => (
                        <Card key={t.title}>
                            <h3 className="font-medium text-white">{t.title}</h3>
                            <p className="mt-2 text-sm leading-relaxed text-slate-400">{t.desc}</p>
                        </Card>
                    ))}
                </div>
                <Card className="mt-5 border-indigo-400/20 bg-indigo-500/[0.06]">
                    <h3 className="font-medium text-white">Gradual move to quantum-resistant keys</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        The treasury will be the first user of PQC signature schemes once they are available on the chain in use.
                    </p>
                </Card>
            </Section>

            {/* Audit */}
            <Section id="audit" title="Three things that get confused" desc="Two audits and a due diligence have different purposes, so we keep them separate.">
                <div className="grid gap-5 md:grid-cols-3">
                    {AUDITS.map((a) => (
                        <Card key={a.title} className="flex flex-col">
                            <span
                                className={`w-fit rounded-full px-2.5 py-1 text-xs ${
                                    a.badge === 'Code audit' ? 'bg-emerald-500/15 text-emerald-300' : 'bg-amber-500/15 text-amber-300'
                                }`}
                            >
                                {a.badge}
                            </span>
                            <h3 className="mt-4 text-xl font-medium text-white">{a.title}</h3>
                            <ul className="mt-4 space-y-3 text-sm text-slate-400">
                                {a.points.map((p) => (
                                    <li key={p} className="flex gap-2">
                                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" /> {p}
                                    </li>
                                ))}
                            </ul>
                        </Card>
                    ))}
                </div>
            </Section>

            {/* Revenue */}
            <Section id="revenue" title="Where returns come from" desc="Three revenue sources that flow back to the community.">
                <div className="grid gap-5 md:grid-cols-3">
                    {REVENUE.map((r) => (
                        <Card key={r.title}>
                            <h3 className="text-xl font-medium text-white">{r.title}</h3>
                            <p className="mt-2 text-slate-400">{r.desc}</p>
                        </Card>
                    ))}
                </div>
            </Section>

            {/* Why now */}
            <section className="mx-auto w-full max-w-6xl px-5 pb-20">
                <div data-reveal className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-indigo-600/25 via-white/[0.02] to-transparent p-8 md:p-14">
                    <h2 className="max-w-2xl text-3xl font-medium leading-tight tracking-tight text-white md:text-5xl">The window to build the key players is open</h2>
                    <div className="mt-8 grid gap-6 md:grid-cols-3">
                        {[
                            'PQC standards are now set.',
                            'Regulatory and migration pressure is starting to build.',
                            'The web3 ecosystem faces direct risk from elliptic-curve cryptography.',
                        ].map((t) => (
                            <p key={t} className="flex gap-3 leading-relaxed text-slate-300">
                                <Check className="mt-1 h-4 w-4 shrink-0 text-indigo-300" /> {t}
                            </p>
                        ))}
                    </div>
                </div>
            </section>

            {/* To be announced */}
            <Section
                id="announced"
                title="Details still to be announced"
                desc="Some details are not final yet. We chose not to fill them with estimates."
                className="pt-0 md:pt-0"
            >
                <ul className="grid gap-3 md:grid-cols-2">
                    {PENDING.map((p) => (
                        <li
                            key={p}
                            data-reveal
                            className="flex items-start justify-between gap-4 rounded-2xl border border-dashed border-white/15 px-5 py-4 text-sm text-slate-300 transition-colors duration-300 hover:border-indigo-400/50 hover:bg-indigo-500/[0.05]"
                        >
                            {p}
                            <span className="shrink-0 rounded-full bg-white/5 px-2.5 py-1 text-xs text-slate-400">Soon</span>
                        </li>
                    ))}
                </ul>
            </Section>

            {/* FAQ */}
            <Section id="faq" title="Frequently asked questions">
                <div data-reveal className="divide-y divide-white/10 rounded-3xl border border-white/10">
                    {FAQ.map((f, i) => {
                        const open = openFaq === i
                        return (
                            <div key={f.q}>
                                <button
                                    type="button"
                                    onClick={() => setOpenFaq(open ? -1 : i)}
                                    aria-expanded={open}
                                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-medium text-white transition-colors hover:bg-white/[0.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-400"
                                >
                                    {f.q}
                                    <svg
                                        viewBox="0 0 20 20"
                                        className={`h-5 w-5 shrink-0 transition-[transform,color] duration-300 ${open ? 'rotate-45 text-indigo-300' : 'text-slate-400'}`}
                                        fill="none"
                                    >
                                        <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                                    </svg>
                                </button>
                                <div data-faq-panel style={{ height: i === 0 ? 'auto' : 0 }} className="overflow-hidden" aria-hidden={!open}>
                                    <p className="px-6 pb-6 leading-relaxed text-slate-400">{f.a}</p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </Section>

            {/* Closing CTA with its own small horizon */}
            <section id="contact" className="px-5 pb-24">
                <div data-reveal className="relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#0a0a16] px-6 pb-52 pt-16 text-center md:px-14">
                    <div className="relative z-10">
                        <h2 className="text-3xl font-medium leading-tight tracking-tight text-white md:text-6xl">Help build the future of cryptography</h2>
                        <p className="mx-auto mt-5 max-w-xl text-lg text-slate-400">Interested in Qadence? Get in touch and we will share more.</p>
                        <a
                            href="#"
                            data-magnetic
                            className="mt-8 inline-block rounded-full bg-indigo-500 px-8 py-3.5 text-base font-medium text-white transition-[background-color,box-shadow] duration-300 hover:bg-indigo-400 hover:shadow-[0_0_40px_rgba(99,102,241,0.65)]"
                        >
                            Get in touch
                        </a>
                    </div>
                    <Horizon id="cta" className="h-[200px]" />
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-white/10 px-5 py-10">
                <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 md:flex-row">
                    <Logo />
                    <nav className="flex flex-wrap justify-center gap-6 text-sm text-slate-400">
                        {NAV.map((n) => (
                            <a key={n.href} href={n.href} className="transition-colors hover:text-white">
                                {n.label}
                            </a>
                        ))}
                    </nav>
                    <p className="text-sm text-slate-500">© 2026 Qadence</p>
                </div>
                <p className="mx-auto mt-6 max-w-6xl text-center text-xs text-slate-600 md:text-left">
                    This page is not financial or legal advice. Tokens with profit rights need review by legal counsel in the relevant jurisdiction.
                </p>
            </footer>
        </main>
    )
}

export default Qadence