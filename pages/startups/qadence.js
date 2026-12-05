'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger)

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

/* TODO: replace with your real contact address */
const CONTACT = 'mailto:hello@example.com'

/* ---------- Content (plain language) ---------- */

const NAV = [
    { label: 'The problem', href: '#problem' },
    { label: 'What we fund', href: '#focus' },
    { label: 'How it works', href: '#how-it-works' },
    { label: 'Who decides', href: '#governance' },
    { label: 'Safety', href: '#security' },
    { label: 'FAQ', href: '#faq' },
]

const AT_RISK = [
    ['RSA', 'Secures websites and banking'],
    ['ECDSA', 'Signs crypto transactions'],
    ['BLS', 'Used in blockchain networks'],
]

const ACCESS_PROBLEMS = [
    ['Hard to get in', 'In many countries, only wealthy or officially approved investors can join early rounds. Venture funds also ask for big, long-term commitments.'],
    ['Gains go to a few', 'When a startup grows, most of the value goes to a small group. The early users and supporters get nothing.'],
    ['Hard to judge the technology', 'In quantum-safe security, even willing investors struggle to tell which startups have solid technology.'],
]

const ACCESS_FIXES = [
    ['A low entry point', 'Join with a small amount of tokens, without needing a venture-fund network or large savings.'],
    ['Experts do the technical checking', 'Our expert panel reviews the technology, so you can take part with more confidence.'],
    ['Open books', 'Where the money goes, which goals were met, and the results can all be checked publicly. Traditional funds keep this private.'],
    ['You take part, not just pay in', 'Members vote, can hand their vote to someone they trust, and share in the results.'],
]

const FUNDING_GAP = [
    ['Early-stage investing is closed', 'In many countries, only accredited investors, or people with big networks and big money, can take part.'],
    ['Venture funds ask for a lot', 'They usually want large, long-term commitments, so ordinary people have almost no way in.'],
    ['Early supporters miss out', 'The value a startup creates goes mostly to a few investors, not the community that used and backed it first.'],
    ['Quantum-safe security is hard to judge', 'Even investors who can get in struggle to tell good cryptography from bad, and the startups lack early funding and expert help.'],
]

const DIFFERENT = [
    ['Experts judge every project', 'A panel of cryptographers and security engineers checks the technical side, so members do not have to be experts to take part with confidence.'],
    ['A low barrier to join', 'Members take part with tokens in small amounts, with no need for a venture-fund network or big money.'],
    ['You take part, not just pay', 'Members vote, hand their vote to someone they trust, and share in the results.'],
    ['Everything is open to check', 'Spending, goals, and results can be verified publicly on the blockchain.'],
    ['Help after we invest', 'Funded startups get independent safety checks, introductions, and help reaching customers.'],
    ['Open source encouraged', 'We encourage funded teams to publish their core code so the community can inspect it.'],
]

const WHY_NOW = [
    'Official quantum-safe standards now exist, set by the US standards agency NIST.',
    'Rules and pressure to switch over are starting to appear.',
    'Blockchains face a direct risk from the locks they use today.',
]

const FOCUS = [
    { id: 'chains', tab: 'Safer blockchains', title: 'Help blockchains survive quantum computers', desc: 'Today’s blockchains rely on locks that quantum computers could one day pick. We fund teams building stronger ones.', items: ['Blockchain networks', 'Crypto wallets', 'Bridges between chains', 'Privacy proofs'] },
    { id: 'tools', tab: 'Core security tools', title: 'The building blocks everyone relies on', desc: 'Software libraries, secure hardware that guards keys, and tools that let a company swap its security lock without rebuilding everything.', items: ['Software libraries', 'Secure key hardware', 'Online identity systems', 'Easy-to-swap security'] },
    { id: 'orgs', tab: 'Banks and governments', title: 'Help the most exposed sectors switch over', desc: 'Tools that show how much quantum risk an organization carries, and services that guide it to safer security.', items: ['Quantum risk checkups', 'Switch-over services', 'Banks and finance', 'Government'] },
    { id: 'tests', tab: 'Testing and checking', title: 'Security that is actually tested', desc: 'Teams that test whether new security software works as promised, look for hidden leaks, and prove the code is correct.', items: ['Testing real software', 'Finding hidden leaks', 'Mathematical proof of correctness'] },
]

const STEPS = [
    ['A team applies', 'A startup sends its proposal and technical documents.'],
    ['Experts check it', 'Our expert panel looks at the team, the idea, and whether it can be built.'],
    ['Members vote', 'Members vote on proposals that pass the expert check.'],
    ['Paid in stages', 'Money is released step by step, each time a goal is confirmed.'],
    ['Public reporting', 'Results are shared openly, on the blockchain and in regular reports.'],
]

const JOURNEYS = {
    member: ['Connect your crypto wallet, then buy or lock up tokens. Tokens give you a vote.', 'Browse proposals: summary, team, the expert panel’s opinion, and goals.', 'Vote yourself, or hand your vote to someone you trust.', 'Follow your portfolio live: money paid out, progress, and results.', 'Claim your share of any profits when a startup is sold or earns revenue.'],
    startup: ['Send us your proposal and technical documents.', 'Pass the expert panel’s review, then a vote by members.', 'Receive money in stages as each goal is confirmed, plus safety checks and introductions.'],
}

const GOVERNANCE = [
    ['Experts check first', 'Every proposal is reviewed by the expert panel before anyone votes.'],
    ['Experts and members decide together', 'The panel’s opinion counts alongside member votes.'],
    ['Hand your vote over', 'Not interested in every decision? Give your vote to someone you trust.'],
    ['Safeguards against tricks', 'A minimum number of votes is required, and we defend against borrowing tokens just to win a vote.'],
]

const FLOW = ['Payment proposed', 'Several people approve', 'Wait 2 to 3 days', 'Community can stop it', 'Payment made']

const SAFETY = [
    ['Several people must approve', 'For example 4 out of 7. No single person can move the money, and approvers live in different places.'],
    ['A 2 to 3 day waiting period', 'Large payments wait first, so the community can spot and stop anything suspicious.'],
    ['Paid in stages', 'If one startup fails, we only lose the stage in progress.'],
    ['Spending limits', 'There is a cap per proposal and per period.'],
    ['Open books', 'Anyone can check every balance and payment, at any time.'],
    ['Quantum-safe keys, step by step', 'Once the blockchain we use supports them, we will protect our own funds this way first.'],
]

const CHECKS = [
    ['Safety check of our own code', 'Code audit', ['At least two outside firms check it before launch', 'A standing reward for anyone who finds a weakness']],
    ['Safety check of funded startups’ code', 'Code audit', ['Done by outside experts independent of us', 'Rules that keep them independent are still to be decided']],
    ['Expert review before we invest', 'Not a code audit', ['The panel judges the idea, team, and feasibility before money is committed']],
]

const RETURNS = [
    ['Ownership stakes', 'We hold a share of each startup, which pays off if it is sold or bought.'],
    ['Profit sharing', 'Startups share part of their license fees or revenue with us.'],
    ['Service fees', 'We earn from services like safety checks and migration advice.'],
]

const PENDING = [
    'How much the fund holds, how much each startup receives, and the minimum amount to join',
    'Who is on the expert panel and the founding team',
    'How many days from application to decision, and to first payment',
    'Who confirms that a goal was reached, and how expert opinion is weighed against votes',
    'Whether members need to verify their identity',
    'Where we are legally based, and who is allowed to join (tokens that share profits need a lawyer’s review)',
    'Whether our blockchain already supports quantum-safe signatures',
]

const FAQ = [
    ['Can one person take the fund’s money?', 'No. Payments need approval from several independent people, and large ones wait 2 to 3 days so the community can review them.'],
    ['Is the expert review the same as a code safety check?', 'No. The panel judges the idea and team before we invest. Code checks are done separately by outside experts.'],
    ['How do you stop big holders from controlling everything?', 'Decisions mix member votes, the expert panel’s opinion, and vote handover. A minimum number of votes is required, and we defend against vote-buying tricks.'],
    ['Can anyone join?', 'Members join with tokens in small amounts. Who is allowed to buy them depends on the laws of each country, and we are still getting legal advice on this.'],
    ['Are returns guaranteed?', 'No. Early-stage investing is risky, many startups fail, and you can lose what you put in.'],
    ['How do startups receive money?', 'In stages, each time a goal is confirmed. Spending limits mean one failed startup cannot empty the fund.'],
]

/* ---------- Small pieces ---------- */

const Check = ({ className = 'h-4 w-4' }) => (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <path d="M4 10.5l4 4 8-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
)

const Section = ({ id, title, desc, children }) => (
    <section id={id} className="mx-auto w-full max-w-6xl scroll-mt-20 px-5 py-20 md:py-28">
        <div data-reveal className="max-w-2xl">
            <h2 className="text-3xl font-medium leading-tight tracking-tight text-white md:text-5xl">{title}</h2>
            {desc && <p className="mt-4 text-lg leading-relaxed text-slate-400">{desc}</p>}
        </div>
        <div className="mt-12">{children}</div>
    </section>
)

const Card = ({ children, className = '' }) => (
    <div data-reveal className={`rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-indigo-400/40 ${className}`}>
        {children}
    </div>
)

/* ---------- Planet decoration (deterministic: same on server and client) ---------- */

const round1 = (n) => Math.round(n * 10) / 10
const frac = (n) => n - Math.floor(n)
const toXY = (a, d) => {
    const r = (a * Math.PI) / 180
    return { x: round1(50 + (50 - d) * Math.sin(r)), y: round1(50 - (50 - d) * Math.cos(r)) }
}

/* Soft land masses and cloud streaks spread around the FULL circle, so something always rolls into view */
const polar = (seed, count, dMin, dMax) =>
    Array.from({ length: count }, (_, i) => {
        const a = (i / count) * 360 + frac(Math.sin((i + seed) * 12.9898) * 43758.5453) * (360 / count) * 0.8
        const d = dMin + frac(Math.sin((i + seed) * 78.233) * 12345.6789) * (dMax - dMin)
        return { ...toXY(a, d), a: round1(a), s: round1(frac(Math.sin((i + seed) * 39.425) * 9876.54) * 10) / 10 }
    })

const LAND = polar(3, 18, 2, 12)
const CLOUDS = polar(11, 14, 1.2, 7)

/* Glowing "cities" in small clusters */
const DOTS = Array.from({ length: 18 }, (_, ci) => {
    const ca = (ci / 18) * 360 + frac(Math.sin(ci * 91.7) * 4375.5453) * 8
    const cd = 3 + frac(Math.sin(ci * 17.3) * 9371.11) * 7
    return Array.from({ length: 3 + (ci % 3) }, (_, k) => {
        const seed = ci * 7 + k
        const a = ca + (frac(Math.sin(seed * 12.9898) * 43758.5453) - 0.5) * 6
        const d = cd + (frac(Math.sin(seed * 78.233) * 12345.6789) - 0.5) * 2.2
        return { ...toXY(a, d), s: round1(frac(Math.sin(seed * 39.425) * 9876.54) * 10) / 10 }
    })
}).flat()

/* Curved network links between nearby cities (paths in the circle's 0-100 box) */
const ARCS = (() => {
    const out = []
    const deg = new Array(DOTS.length).fill(0)
    for (let i = 0; i < DOTS.length; i++) {
        for (let j = i + 1; j < DOTS.length; j++) {
            if (deg[i] >= 3 || deg[j] >= 3) continue
            const dx = DOTS[j].x - DOTS[i].x
            const dy = DOTS[j].y - DOTS[i].y
            const dist = Math.hypot(dx, dy)
            if (dist > 1.5 && dist < 12.5) {
                const k = (i + j) % 2 ? 0.25 : -0.25
                const cx = round1((DOTS[i].x + DOTS[j].x) / 2 - dy * k)
                const cy = round1((DOTS[i].y + DOTS[j].y) / 2 + dx * k)
                out.push(`M${DOTS[i].x} ${DOTS[i].y} Q${cx} ${cy} ${DOTS[j].x} ${DOTS[j].y}`)
                deg[i]++
                deg[j]++
            }
        }
    }
    return out
})()

/* Glowing planet horizon: haze, body, spinning surface (meridians, land, cities, links, clouds),
   lit rim, orbiting satellites, and a flare on the rim. */
const Horizon = ({ className = '' }) => (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden ${className}`}>
        <div data-planet className="absolute inset-0">
            <div data-glow className="absolute left-1/2 top-12 h-56 w-[85%] -translate-x-1/2 rounded-[100%] bg-indigo-500/25 blur-3xl" />
            <div className="absolute left-1/2 top-14 h-20 w-[75%] -translate-x-1/2 rounded-[100%] bg-gradient-to-r from-transparent via-cyan-300/30 to-transparent blur-2xl" />

            <div
                className="absolute left-1/2 top-20 aspect-square w-[220%] -translate-x-1/2 rounded-full"
                style={{
                    background:
                        'radial-gradient(ellipse 55% 12% at 50% 0%, rgba(125,211,252,0.32), rgba(129,140,248,0.38) 40%, transparent 72%), radial-gradient(circle at 50% 0%, #1c2a6b 0%, #0d1236 22%, #07091c 45%, #05050c 70%)',
                    boxShadow: '0 -1px 0 0 rgba(224,242,254,0.95), 0 -6px 30px 2px rgba(125,170,252,0.65), 0 -30px 120px 20px rgba(99,102,241,0.38), inset 0 10px 50px rgba(129,140,248,0.5)',
                }}
            >
                <div className="absolute inset-0 overflow-hidden rounded-full">
                    {/* Meridian lines radiating from the centre make the spin obvious */}
                    <div
                        data-spin="120"
                        className="absolute inset-0"
                        style={{
                            background: 'repeating-conic-gradient(from 0deg at 50% 50%, rgba(165,180,252,0) 0deg, rgba(165,180,252,0.16) 0.6deg, rgba(165,180,252,0) 1.4deg, rgba(165,180,252,0) 7deg)',
                            WebkitMaskImage: 'radial-gradient(closest-side, transparent 68%, #000 97%)',
                            maskImage: 'radial-gradient(closest-side, transparent 68%, #000 97%)',
                        }}
                    />
                    {/* Land, network links, and cities */}
                    <div data-spin="100" className="absolute inset-0">
                        {LAND.map((p, i) => (
                            <span key={i} className="absolute rounded-full bg-indigo-300/[0.2] blur-2xl"
                                style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${8 + p.s * 9}%`, height: `${2.2 + p.s * 2.4}%`, transform: `translate(-50%, -50%) rotate(${p.a}deg)` }} />
                        ))}
                        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
                            {ARCS.map((d, i) => (
                                <path key={i} d={d} fill="none" stroke="rgba(165,180,252,0.3)" strokeWidth="0.06" />
                            ))}
                            {ARCS.filter((_, i) => i % 4 === 0).map((d, i) => (
                                <path key={i} d={d} data-pulse pathLength="100" fill="none" stroke="rgba(224,231,255,0.95)" strokeWidth="0.14"
                                    strokeLinecap="round" strokeDasharray="6 94" strokeDashoffset="6" />
                            ))}
                        </svg>
                        {DOTS.map((p, i) => (
                            <span key={i} data-dot className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
                                style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${2 + p.s * 2.5}px`, height: `${2 + p.s * 2.5}px`, background: p.s > 0.7 ? '#ffffff' : '#c7d2fe', boxShadow: `0 0 ${6 + p.s * 8}px ${1 + p.s * 2}px rgba(165,180,252,0.9)` }} />
                        ))}
                    </div>
                    {/* Clouds spin a little faster for depth */}
                    <div data-spin="60" className="absolute inset-0">
                        {CLOUDS.map((p, i) => (
                            <span key={i} className="absolute rounded-full bg-slate-100/[0.2] blur-lg"
                                style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${6 + p.s * 8}%`, height: `${0.9 + p.s}%`, transform: `translate(-50%, -50%) rotate(${p.a}deg)` }} />
                        ))}
                    </div>
                </div>

                {/* Lit rim, brightest at the top centre */}
                <div
                    className="absolute inset-0 rounded-full"
                    style={{
                        boxShadow: 'inset 0 3px 3px rgba(224,231,255,0.95), inset 0 16px 44px rgba(125,211,252,0.4)',
                        WebkitMaskImage: 'radial-gradient(ellipse 45% 10% at 50% 0%, #000 25%, transparent 100%)',
                        maskImage: 'radial-gradient(ellipse 45% 10% at 50% 0%, #000 25%, transparent 100%)',
                    }}
                />

                {/* Satellites on a slightly larger orbit, outside the planet clip */}
                <div data-orbit="55" className="absolute -inset-[2.5%]">
                    {[0, 165].map((deg) => (
                        <div key={deg} className="absolute inset-0" style={{ transform: `rotate(${deg}deg)` }}>
                            <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
                                <span className="block h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_10px_3px_rgba(255,255,255,0.8)]" />
                                <span className="absolute right-full top-1/2 h-px w-24 -translate-y-1/2 bg-gradient-to-l from-white/80 to-transparent" />
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Flare on the lit rim */}
            <div className="absolute inset-x-0 top-[78px] flex justify-center">
                <div data-flare className="h-[2px] w-[36%] rounded-full bg-gradient-to-r from-transparent via-white to-transparent shadow-[0_0_30px_8px_rgba(165,180,252,0.7)]" />
            </div>
        </div>
    </div>
)

/* ---------- Page ---------- */

export default function Qadence() {
    const root = useRef(null)
    const [focus, setFocus] = useState(FOCUS[0].id)
    const [journey, setJourney] = useState('member')
    const [openFaq, setOpenFaq] = useState(0)
    const [menu, setMenu] = useState(false)
    const active = FOCUS.find((f) => f.id === focus)

    useIsoLayoutEffect(() => {
        const mm = gsap.matchMedia()
        mm.add('(prefers-reduced-motion: no-preference)', () => {
            const q = (s) => gsap.utils.toArray(s, root.current)

            /* One orchestrated moment: the hero headline */
            gsap.timeline({ defaults: { ease: 'power3.out' } })
                .from(q('[data-word]'), { yPercent: 110, duration: 0.9, stagger: 0.07 })
                .from(q('[data-hero-fade]'), { y: 16, opacity: 0, duration: 0.6, stagger: 0.1 }, '-=0.4')

            /* The planet rises, then everything on it keeps moving */
            gsap.fromTo('[data-planet]', { yPercent: 30, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 2.2, ease: 'power3.out' })
            q('[data-spin]').forEach((el) =>
                gsap.to(el, { rotation: 360, duration: Number(el.dataset.spin), ease: 'none', repeat: -1, transformOrigin: '50% 50%' })
            )
            q('[data-orbit]').forEach((el) =>
                gsap.fromTo(el, { rotation: -35 }, { rotation: 325, duration: Number(el.dataset.orbit), ease: 'none', repeat: -1, transformOrigin: '50% 50%' })
            )
            gsap.fromTo(q('[data-pulse]'), { strokeDashoffset: 6 }, { strokeDashoffset: -100, duration: 2.6, ease: 'power1.inOut', repeat: -1, repeatDelay: 1.5, stagger: { each: 0.25, from: 'random' } })
            gsap.to(q('[data-dot]'), { opacity: 0.25, duration: 1.2, repeat: -1, yoyo: true, ease: 'sine.inOut', stagger: { each: 0.2, from: 'random' } })
            gsap.to('[data-flare]', { scaleX: 0.55, opacity: 0.55, duration: 4, ease: 'sine.inOut', repeat: -1, yoyo: true })
            gsap.to('[data-glow]', { opacity: 0.45, duration: 3, ease: 'sine.inOut', repeat: -1, yoyo: true })

            /* Planet sinks slowly as the hero scrolls away */
            gsap.to('[data-planet]', { y: 120, ease: 'none', scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: true } })

            /* Scroll reveal */
            gsap.set(q('[data-reveal]'), { opacity: 0, y: 28 })
            ScrollTrigger.batch(q('[data-reveal]'), {
                start: 'top 92%',
                once: true,
                onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out', overwrite: true }),
            })

            /* Safety flow: highlight each step in turn while on screen */
            const nodes = q('[data-flow]')
            const tl = gsap.timeline({ repeat: -1, paused: true })
            nodes.forEach((n, i) => {
                tl.to(n, { backgroundColor: 'rgba(99,102,241,0.25)', color: '#fff', duration: 0.3 }, i * 0.9)
                    .to(n, { backgroundColor: 'rgba(99,102,241,0)', color: '#cbd5e1', duration: 0.4 }, i * 0.9 + 0.7)
            })
            ScrollTrigger.create({ trigger: nodes[0], start: 'top 85%', end: 'bottom+=400 top', onToggle: (s) => (s.isActive ? tl.play() : tl.pause()) })

            /* Progress bar */
            gsap.fromTo('[data-progress]', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } })
        }, root)
        return () => mm.revert()
    }, [])

    return (
        <main ref={root} className="min-h-screen scroll-smooth bg-[#07070f] text-slate-300 antialiased">
            <div data-progress className="fixed left-0 top-0 z-[60] h-0.5 w-full origin-left scale-x-0 bg-indigo-400" />

            <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07070f]/80 backdrop-blur">
                <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between px-5">
                    <a href="#" className="text-lg font-semibold tracking-tight text-white">Qadence</a>
                    <nav className="hidden items-center gap-7 text-[15px] lg:flex" aria-label="Main">
                        {NAV.map((n) => (
                            <a key={n.href} href={n.href} className="text-slate-400 transition-colors hover:text-white">{n.label}</a>
                        ))}
                    </nav>
                    <a href={CONTACT} className="hidden rounded-full bg-indigo-500 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-400 lg:block">Get in touch</a>
                    <button type="button" className="rounded-lg border border-white/10 p-2 text-slate-300 lg:hidden" onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-label="Toggle menu">
                        <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none"><path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
                    </button>
                </div>
                {menu && (
                    <div className="flex flex-col gap-3 border-t border-white/10 px-5 py-4 text-sm lg:hidden">
                        {NAV.map((n) => (
                            <a key={n.href} href={n.href} onClick={() => setMenu(false)}>{n.label}</a>
                        ))}
                        <a href={CONTACT} className="mt-2 rounded-full bg-indigo-500 px-4 py-2.5 text-center font-medium text-white">Get in touch</a>
                    </div>
                )}
            </header>

            {/* Hero */}
            <div data-hero className="relative z-0 flex min-h-[max(calc(100vh-68px),720px)] flex-col items-center justify-start overflow-hidden px-5 pb-[36vh] pt-[8vh] text-center">
                <Horizon className="h-[calc(40vh+80px)] min-h-[380px]" />
                <div className="relative z-10 mx-auto max-w-4xl">
                    <h1 className="text-5xl font-medium leading-[1.05] tracking-[-0.04em] text-white sm:text-6xl md:text-7xl">
                        {'Keeping data safe in the quantum era'.split(' ').map((w, i) => (
                            <span key={i} className="mr-[0.25em] inline-block overflow-hidden pb-[0.12em] align-bottom">
                                <span data-word className="inline-block">{w}</span>
                            </span>
                        ))}
                    </h1>
                    <p data-hero-fade className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400 md:text-xl">
                        Qadence is a community fund for quantum-safe security. Technical experts review every project, and members who put in small amounts help fund it, vote on it, and share in the results.
                    </p>
                    <div data-hero-fade className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                        <a href="#problem" className="w-full rounded-full bg-indigo-500 px-8 py-3.5 font-medium text-white transition-colors hover:bg-indigo-400 sm:w-auto">Why it matters</a>
                        <a href="#how-it-works" className="w-full rounded-full border border-white/15 px-8 py-3.5 font-medium text-white transition-colors hover:bg-white/5 sm:w-auto">See how it works</a>
                    </div>
                </div>
            </div>

            <Section id="problem" title="The threat is here now, not later" desc="Nearly everything online is protected by digital locks, from bank transfers to crypto wallets. A powerful enough quantum computer is expected to pick those locks.">
                <div className="grid gap-5 md:grid-cols-5">
                    <Card className="md:col-span-3">
                        <h3 className="text-xl font-medium text-white">Stolen today, opened later</h3>
                        <p className="mt-2 text-slate-400">Someone can copy locked data now and open it years from now, once quantum computers are strong enough. Anything that must stay secret for years is already at risk.</p>
                        <div className="mt-8 grid gap-3 text-sm sm:grid-cols-2">
                            <div className="rounded-2xl border border-white/10 p-4"><p className="text-slate-500">Today</p><p className="mt-1 text-white">Locked data is copied</p></div>
                            <div className="rounded-2xl border border-indigo-400/30 bg-indigo-500/10 p-4"><p className="text-indigo-300">Later</p><p className="mt-1 text-white">Quantum computers open it</p></div>
                        </div>
                    </Card>
                    <Card className="md:col-span-2">
                        <h3 className="text-xl font-medium text-white">Locks at risk</h3>
                        <ul className="mt-4 space-y-2">
                            {AT_RISK.map(([name, use]) => (
                                <li key={name} className="rounded-xl border border-white/10 px-4 py-2.5 text-sm">
                                    <span className="font-medium text-white">{name}</span>
                                    <span className="block text-slate-400">{use}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-4 text-sm text-slate-400">Safer locks already exist, but the startups building them lack early funding and experts who can judge their quality.</p>
                    </Card>
                </div>
            </Section>

            <Section id="access" title="Early-stage investing is closed to most people" desc="Backing young companies has mostly been open to wealthy investors and people with the right connections. That leaves out the community that uses these products first.">
                <div className="grid gap-5 md:grid-cols-3">
                    {ACCESS_PROBLEMS.map(([t, d]) => (
                        <Card key={t}><h3 className="text-xl font-medium text-white">{t}</h3><p className="mt-2 text-slate-400">{d}</p></Card>
                    ))}
                </div>
                <h3 data-reveal className="mt-14 text-2xl font-medium text-white md:text-3xl">How we open the door</h3>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    {ACCESS_FIXES.map(([t, d]) => (
                        <Card key={t}>
                            <div className="flex items-start gap-3">
                                <Check className="mt-1 h-4 w-4 shrink-0 text-indigo-400" />
                                <div><h4 className="font-medium text-white">{t}</h4><p className="mt-2 text-sm leading-relaxed text-slate-400">{d}</p></div>
                            </div>
                        </Card>
                    ))}
                </div>
                <Card className="mt-5 border-indigo-400/20 bg-indigo-500/[0.06]">
                    <p className="text-lg leading-relaxed text-white">We open early-stage investing to everyone, so anyone can help fund and share in the growth of tomorrow’s digital security.</p>
                    <p className="mt-3 text-sm text-slate-400">Who can take part depends on the laws where you live. We are still finalizing these details.</p>
                </Card>
            </Section>

            <Section id="access" title="The other half: who gets to fund the fix" desc="Quantum-safe security needs money and expert judgment. Both are hard to find for early-stage teams, and hard for ordinary people to reach.">
                <div className="grid gap-5 sm:grid-cols-2">
                    {FUNDING_GAP.map(([t, d]) => (
                        <Card key={t}><h3 className="font-medium text-white">{t}</h3><p className="mt-2 text-sm leading-relaxed text-slate-400">{d}</p></Card>
                    ))}
                </div>
            </Section>

            <Section id="solution" title="Community money, checked by experts" desc="Six things that make our fund different.">
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {DIFFERENT.map(([t, d]) => (
                        <Card key={t}><h3 className="font-medium text-white">{t}</h3><p className="mt-2 text-sm leading-relaxed text-slate-400">{d}</p></Card>
                    ))}
                </div>
            </Section>

            <Section id="focus" title="What we fund" desc="Pick an area to see the kind of projects we look for.">
                <div data-reveal className="flex flex-wrap gap-2" role="tablist">
                    {FOCUS.map((f) => (
                        <button key={f.id} type="button" role="tab" aria-selected={focus === f.id} onClick={() => setFocus(f.id)}
                            className={`rounded-full border px-5 py-2.5 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${focus === f.id ? 'border-indigo-400 bg-indigo-500/15 text-white' : 'border-white/10 text-slate-400 hover:text-white'}`}>
                            {f.tab}
                        </button>
                    ))}
                </div>
                <Card className="mt-6 grid gap-8 p-8 md:grid-cols-2">
                    <div key={active.id}>
                        <h3 className="text-2xl font-medium text-white">{active.title}</h3>
                        <p className="mt-3 leading-relaxed text-slate-400">{active.desc}</p>
                    </div>
                    <ul className="grid grid-cols-1 gap-3 self-start sm:grid-cols-2">
                        {active.items.map((i) => (
                            <li key={i} className="flex items-center gap-2 rounded-2xl border border-white/10 px-4 py-3 text-sm text-slate-200">
                                <Check className="h-4 w-4 shrink-0 text-indigo-400" /> {i}
                            </li>
                        ))}
                    </ul>
                </Card>
            </Section>

            <Section id="how-it-works" title="From idea to funded" desc="Five stages, and anyone can follow each one.">
                <ol className="grid gap-4 md:grid-cols-5">
                    {STEPS.map(([title, desc], i) => (
                        <li key={title} data-reveal className="rounded-3xl border border-white/10 bg-[#0d0d18] p-5">
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1a1b4b] text-sm font-medium text-indigo-300">{i + 1}</span>
                            <h3 className="mt-4 font-medium text-white">{title}</h3>
                            <p className="mt-2 text-sm leading-relaxed text-slate-400">{desc}</p>
                        </li>
                    ))}
                </ol>

                <div data-reveal className="mt-14 inline-flex rounded-full border border-white/10 bg-white/[0.03] p-1">
                    {[['member', 'Member / investor'], ['startup', 'Startup']].map(([k, label]) => (
                        <button key={k} type="button" aria-pressed={journey === k} onClick={() => setJourney(k)}
                            className={`rounded-full px-5 py-2 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${journey === k ? 'bg-indigo-500 text-white' : 'text-slate-400 hover:text-white'}`}>
                            {label}
                        </button>
                    ))}
                </div>
                <ol className="mt-6 space-y-3">
                    {JOURNEYS[journey].map((s, i) => (
                        <li key={s} className="flex gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-5">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-sm font-medium text-indigo-300">{i + 1}</span>
                            <p className="leading-relaxed text-slate-300">{s}</p>
                        </li>
                    ))}
                </ol>
            </Section>

            <Section id="governance" title="Who decides" desc="Members vote, experts advise, and you can hand your vote to someone you trust. This keeps a few big holders from controlling everything.">
                <div className="grid gap-5 sm:grid-cols-2">
                    {GOVERNANCE.map(([t, d]) => (
                        <Card key={t}><h3 className="font-medium text-white">{t}</h3><p className="mt-2 text-sm leading-relaxed text-slate-400">{d}</p></Card>
                    ))}
                </div>
            </Section>

            <Section id="security" title="How we keep the money safe" desc="Several layers protect the community’s funds, from the people who approve payments to the security technology itself.">
                <Card className="mb-5 flex flex-col gap-3 p-4 md:flex-row">
                    {FLOW.map((s) => (
                        <div key={s} data-flow className="flex-1 rounded-2xl border border-white/10 px-4 py-3 text-center text-sm text-slate-300">{s}</div>
                    ))}
                </Card>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {SAFETY.map(([t, d]) => (
                        <Card key={t}><h3 className="font-medium text-white">{t}</h3><p className="mt-2 text-sm leading-relaxed text-slate-400">{d}</p></Card>
                    ))}
                </div>
            </Section>

            <Section id="audit" title="Three checks, kept separate" desc="An audit is when an outside expert checks software for weaknesses. We keep the two audits apart from the expert review because they do different jobs.">
                <div className="grid gap-5 md:grid-cols-3">
                    {CHECKS.map(([title, badge, points]) => (
                        <Card key={title}>
                            <span className={`rounded-full px-2.5 py-1 text-xs ${badge === 'Code audit' ? 'bg-emerald-500/15 text-emerald-300' : 'bg-amber-500/15 text-amber-300'}`}>{badge}</span>
                            <h3 className="mt-4 text-xl font-medium text-white">{title}</h3>
                            <ul className="mt-4 space-y-3 text-sm text-slate-400">
                                {points.map((p) => (
                                    <li key={p} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" /> {p}</li>
                                ))}
                            </ul>
                        </Card>
                    ))}
                </div>
            </Section>

            <Section id="revenue" title="Where returns come from" desc="Three ways the fund can earn money. Any share for members depends on how the startups do.">
                <div className="grid gap-5 md:grid-cols-3">
                    {RETURNS.map(([t, d]) => (
                        <Card key={t}><h3 className="text-xl font-medium text-white">{t}</h3><p className="mt-2 text-slate-400">{d}</p></Card>
                    ))}
                </div>
            </Section>

            <section className="mx-auto w-full max-w-6xl px-5 pb-20">
                <div data-reveal className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-indigo-600/25 via-white/[0.02] to-transparent p-8 md:p-14">
                    <h2 className="max-w-2xl text-3xl font-medium leading-tight tracking-tight text-white md:text-5xl">Why now</h2>
                    <div className="mt-8 grid gap-6 md:grid-cols-3">
                        {WHY_NOW.map((t) => (
                            <p key={t} className="flex gap-3 leading-relaxed text-slate-300"><Check className="mt-1 h-4 w-4 shrink-0 text-indigo-300" /> {t}</p>
                        ))}
                    </div>
                </div>
            </section>

            <Section id="announced" title="Still to be announced" desc="Some details are not final. We would rather say so than guess.">
                <ul className="grid gap-3 md:grid-cols-2">
                    {PENDING.map((p) => (
                        <li key={p} data-reveal className="rounded-2xl border border-dashed border-white/15 px-5 py-4 text-sm text-slate-300">{p}</li>
                    ))}
                </ul>
            </Section>

            <Section id="faq" title="Questions people ask">
                <div data-reveal className="divide-y divide-white/10 rounded-3xl border border-white/10">
                    {FAQ.map(([q, a], i) => {
                        const open = openFaq === i
                        return (
                            <div key={q}>
                                <h3>
                                    <button type="button" aria-expanded={open} aria-controls={`faq-${i}`} onClick={() => setOpenFaq(open ? -1 : i)}
                                        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-medium text-white transition-colors hover:bg-white/[0.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-400">
                                        {q}
                                        <svg viewBox="0 0 20 20" className={`h-5 w-5 shrink-0 transition-transform duration-300 ${open ? 'rotate-45 text-indigo-300' : 'text-slate-400'}`} fill="none" aria-hidden="true">
                                            <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                                        </svg>
                                    </button>
                                </h3>
                                <div id={`faq-${i}`} role="region" className={`grid transition-[grid-template-rows] duration-300 ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                                    <div className="overflow-hidden"><p className="px-6 pb-6 leading-relaxed text-slate-400">{a}</p></div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </Section>

            <section id="contact" className="px-5 pb-24">
                <div data-reveal className="mx-auto max-w-4xl rounded-[2rem] border border-white/10 bg-gradient-to-br from-indigo-600/25 via-white/[0.02] to-transparent px-6 py-16 text-center md:px-14">
                    <h2 className="text-3xl font-medium leading-tight tracking-tight text-white md:text-5xl">Help build safer digital security</h2>
                    <p className="mx-auto mt-5 max-w-xl text-lg text-slate-400">Interested in Qadence? Get in touch and we will share more.</p>
                    <a href={CONTACT} className="mt-8 inline-block rounded-full bg-indigo-500 px-8 py-3.5 font-medium text-white transition-colors hover:bg-indigo-400">Get in touch</a>
                </div>
            </section>

            <footer className="border-t border-white/10 px-5 py-10">
                <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 md:flex-row">
                    <span className="text-lg font-semibold text-white">Qadence</span>
                    <p className="text-sm text-slate-500">© 2026 Qadence</p>
                </div>
                <p className="mx-auto mt-6 max-w-6xl text-center text-xs text-slate-600 md:text-left">
                    This page is not financial or legal advice. Early-stage investing is risky and returns are not guaranteed. Who may join depends on local law, and tokens that share profits need review by a lawyer in the relevant country.
                </p>
            </footer>
        </main>
    )
}