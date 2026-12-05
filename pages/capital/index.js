"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Link from "next/link"

gsap.registerPlugin(ScrollTrigger)

const USD_IDR = 18000

const HOLDINGS = [
    { ticker: "NVDA", name: "NVIDIA Corp.", buyPrice: 95.2, currentPrice: 142.8, shares: 20, since: "Jan 2025" },
    { ticker: "AAPL", name: "Apple Inc.", buyPrice: 172.5, currentPrice: 228.1, shares: 15, since: "Mar 2024" },
    { ticker: "BBCA", name: "Bank Central Asia", buyPrice: 9800, currentPrice: 9150, shares: 500, since: "Jun 2024", currency: "IDR" },
    { ticker: "TLKM", name: "Telkom Indonesia", buyPrice: 3200, currentPrice: 3650, shares: 800, since: "Sep 2024", currency: "IDR" },
    { ticker: "MSFT", name: "Microsoft Corp.", buyPrice: 310.4, currentPrice: 421.7, shares: 8, since: "Nov 2023" },
    { ticker: "TSLA", name: "Tesla Inc.", buyPrice: 260.0, currentPrice: 238.4, shares: 10, since: "Feb 2025" },
]

const CLOUDS = [
    { top: 6, w: 38, o: 0.1, dur: 170, blur: 3, depth: 0.1, flip: false },
    { top: 22, w: 26, o: 0.14, dur: 120, blur: 2, depth: 0.2, flip: true },
    { top: 40, w: 44, o: 0.09, dur: 190, blur: 4, depth: 0.1, flip: true },
    { top: 58, w: 22, o: 0.16, dur: 100, blur: 1.5, depth: 0.35, flip: false },
    { top: 76, w: 36, o: 0.11, dur: 160, blur: 3, depth: 0.15, flip: false },
]

const formatMoney = (value, currency = "USD") =>
    new Intl.NumberFormat(currency === "IDR" ? "id-ID" : "en-US", {
        style: "currency",
        currency,
        maximumFractionDigits: currency === "IDR" ? 0 : 2,
    }).format(value)

const formatPct = (value) => `${value >= 0 ? "+" : ""}${value.toFixed(2)}%`

const toUSD = (value, currency = "USD") => (currency === "IDR" ? value / USD_IDR : value)

const CloudShape = () => (
    <svg viewBox="0 0 240 100" className="block h-auto w-full" fill="#ffffff" aria-hidden="true">
        <circle cx="62" cy="64" r="26" />
        <circle cx="108" cy="46" r="38" />
        <circle cx="158" cy="56" r="32" />
        <circle cx="198" cy="70" r="20" />
        <rect x="40" y="64" width="176" height="26" rx="13" />
    </svg>
)

const Clouds = () => {
    const rootRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            const mm = gsap.matchMedia()
            const clouds = gsap.utils.toArray("[data-cloud]")

            mm.add("(prefers-reduced-motion: no-preference)", () => {
                clouds.forEach((el, i) => {
                    const c = CLOUDS[i]
                    gsap.fromTo(
                        el,
                        { x: () => -el.offsetWidth },
                        { x: () => window.innerWidth, duration: c.dur, ease: "none", repeat: -1, invalidateOnRefresh: true }
                    ).progress((i * 0.37 + 0.1) % 1)

                    gsap.to(el.firstElementChild, {
                        y: -420 * c.depth,
                        ease: "none",
                        scrollTrigger: { trigger: document.documentElement, start: "top top", end: "bottom bottom", scrub: 1 },
                    })
                })
            })

            mm.add("(prefers-reduced-motion: reduce)", () => {
                clouds.forEach((el, i) => gsap.set(el, { x: () => (i / clouds.length) * window.innerWidth * 0.85 }))
            })
        }, rootRef)

        return () => ctx.revert()
    }, [])

    return (
        <div ref={rootRef} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
            {CLOUDS.map((c, i) => (
                <div key={i} data-cloud className="absolute left-0 will-change-transform" style={{ top: `${c.top}%`, width: `clamp(160px, ${c.w}vw, 620px)` }}>
                    <div style={{ opacity: c.o, filter: `blur(${c.blur}px)`, transform: c.flip ? "scaleX(-1)" : undefined }}>
                        <CloudShape />
                    </div>
                </div>
            ))}
        </div>
    )
}

const Capital = () => {
    const root = useRef(null)

    const cards = HOLDINGS.map((h) => {
        const returnPct = ((h.currentPrice - h.buyPrice) / h.buyPrice) * 100
        const pnl = (h.currentPrice - h.buyPrice) * h.shares
        return { ...h, returnPct, pnl, positive: returnPct >= 0 }
    })

    const invested = HOLDINGS.reduce((s, h) => s + toUSD(h.buyPrice * h.shares, h.currency), 0)
    const current = HOLDINGS.reduce((s, h) => s + toUSD(h.currentPrice * h.shares, h.currency), 0)
    const totalPnl = current - invested
    const totalPct = (totalPnl / invested) * 100

    const summary = [
        ["Invested", formatMoney(invested), ""],
        ["Current value", formatMoney(current), ""],
        ["Total return", formatPct(totalPct), totalPct >= 0 ? "text-emerald-200" : "text-red-200"],
    ]

    useEffect(() => {
        const ctx = gsap.context(() => {
            const mm = gsap.matchMedia()

            mm.add("(prefers-reduced-motion: no-preference)", () => {
                gsap.from("[data-nav]", { y: -16, opacity: 0, duration: 0.7, stagger: 0.06, ease: "power3.out" })

                gsap.to("[data-progress]", {
                    scaleX: 1,
                    ease: "none",
                    scrollTrigger: { trigger: document.documentElement, start: "top top", end: "bottom bottom", scrub: 0.3 },
                })

                gsap.from("[data-hero]", { y: 28, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out" })

                const reveals = gsap.utils.toArray("[data-reveal]")
                gsap.set(reveals, { opacity: 0, y: 50 })
                ScrollTrigger.batch(reveals, {
                    start: "top 92%",
                    once: true,
                    onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: "power3.out", overwrite: true }),
                })
            })

            mm.add("(prefers-reduced-motion: reduce)", () => {
                gsap.set("[data-progress]", { scaleX: 0 })
            })
        }, root)

        return () => ctx.revert()
    }, [])

    const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"

    return (
        <main ref={root} className="isolate min-h-screen overflow-x-hidden bg-[#1A6DE0] text-white antialiased">
            <Clouds />
            <style
                dangerouslySetInnerHTML={{
                    __html: `
                        @import url("https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap");
                        .font-serif-display { font-family: "Instrument Serif", Georgia, "Times New Roman", serif; letter-spacing: 0.015em; }
                    `,
                }}
            />

            {/* Cards */}
            <section className="mx-auto max-w-6xl px-5 pb-20 pt-8 md:px-6 md:pb-32 md:pt-12">
                <Link
                    href="/"
                    className={`mb-10 inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-2 text-[14px] text-white transition-colors hover:bg-white hover:text-[#1A6DE0] md:mb-14 ${focus}`}
                >
                    <span aria-hidden="true">←</span> Back
                </Link>

                <div className="max-w-2xl">
                    <h2 className="font-serif-display text-3xl font-normal leading-tight sm:text-4xl md:text-5xl">Track Record</h2>
                    <p className="mt-4 text-base text-[#D4E4FC] md:mt-5 md:text-lg">The returns I’ve made from stocks I’ve traded.</p>
                </div>

                <div className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-16 md:gap-6 lg:grid-cols-3">
                    {cards.map((c) => (
                        <article
                            key={c.ticker}
                            data-reveal
                            className="group flex flex-col rounded-2xl border border-white/25 bg-white/10 p-6 transition hover:border-white/60 hover:bg-white/[0.16] md:p-8"
                        >
                            <div className="flex items-center justify-between gap-3">
                                <span className="rounded-full border border-white/30 px-3 py-1 text-xs tracking-[0.14em] text-[#E6EFFD]">{c.ticker}</span>
                                <span className="text-xs text-[#A9C8F6]">Traded {c.since}</span>
                            </div>

                            <h3 className="mt-5 text-lg font-medium md:text-xl">{c.name}</h3>

                            <p className="mt-6 text-xs text-[#A9C8F6] md:text-sm">Total return</p>
                            <p className={`mt-1 font-serif-display text-5xl ${c.positive ? "text-emerald-200" : "text-red-200"}`}>
                                <span aria-hidden="true" className="mr-1 text-2xl align-middle">{c.positive ? "▲" : "▼"}</span>
                                {formatPct(c.returnPct)}
                            </p>

                            <dl className="mt-7 divide-y divide-white/15 border-t border-white/20 text-sm">
                                <div className="flex justify-between py-3">
                                    <dt className="text-[#A9C8F6]">Buy price</dt>
                                    <dd className="text-[#F2F7FF]">{formatMoney(c.buyPrice, c.currency)}</dd>
                                </div>
                                <div className="flex justify-between py-3">
                                    <dt className="text-[#A9C8F6]">Sell price</dt>
                                    <dd className="text-[#F2F7FF]">{formatMoney(c.currentPrice, c.currency)}</dd>
                                </div>
                                <div className="flex justify-between py-3">
                                    <dt className="text-[#A9C8F6]">Profit / loss</dt>
                                    <dd className={c.positive ? "text-emerald-200" : "text-red-200"}>{formatMoney(c.pnl, c.currency)}</dd>
                                </div>
                            </dl>
                        </article>
                    ))}
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-white/20 px-5 py-10 md:px-6 md:py-12">
                <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 text-sm text-[#A9C8F6] md:flex-row">
                    <p className="font-semibold text-white">Fauzan Husain</p>
                    <p>For information only. Not investment advice.</p>
                </div>
                <p className="mx-auto mt-8 max-w-6xl text-xs text-[#8FB8F3] md:mt-10">© 2026 Fauzan Husain</p>
            </footer>
        </main>
    )
}

export default Capital