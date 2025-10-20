
"use client"

import React, { useEffect, useRef, useState } from "react"
import Image from "next/image"

const themes = [
    { id: 1, title: "Health Tech", desc: "Build solutions to improve patient care and health data workflows.", src: "/health-tech.svg" },
    { id: 2, title: "Cyber Security", desc: "Protect systems, find vulnerabilities, and build resilient services.", src: "/cyber.svg" },
    { id: 3, title: "FinTech / Green", desc: "Innovate in finance and sustainability — payments, carbon tracking, lending.", src: "/fintech.svg" },
]

export default function Themes({ autoplay = true, interval = 4500 }) {
    const [index, setIndex] = useState(0)
    const len = themes.length
    const timerRef = useRef(null)
    const containerRef = useRef(null)
    const touch = useRef({ x: 0, y: 0 })

    useEffect(() => {
        if (!autoplay) return
        timerRef.current = setInterval(() => setIndex((i) => (i + 1) % len), interval)
        return () => clearInterval(timerRef.current)
    }, [autoplay, interval, len])

    useEffect(() => {
        const onKey = (e) => {
            if (e.key === "ArrowRight") setIndex((i) => (i + 1) % len)
            if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + len) % len)
        }
        window.addEventListener("keydown", onKey)
        return () => window.removeEventListener("keydown", onKey)
    }, [len])

    function go(i, restart = true) {
        clearInterval(timerRef.current)
        setIndex(i)
        if (restart && autoplay) timerRef.current = setInterval(() => setIndex((s) => (s + 1) % len), interval)
    }

    // Touch / swipe support
    function onTouchStart(e) {
        const t = e.touches[0]
        touch.current.x = t.clientX
        touch.current.y = t.clientY
        clearInterval(timerRef.current)
    }

    function onTouchEnd(e) {
        const t = (e.changedTouches && e.changedTouches[0]) || {}
        const dx = (t.clientX || 0) - touch.current.x
        const dy = (t.clientY || 0) - touch.current.y
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
            if (dx < 0) setIndex((i) => (i + 1) % len)
            else setIndex((i) => (i - 1 + len) % len)
        }
        // restart autoplay
        if (autoplay) timerRef.current = setInterval(() => setIndex((s) => (s + 1) % len), interval)
    }

    return (
        <section className="w-full max-w-5xl mx-auto py-10 px-4">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Themes</h2>
                <div className="hidden sm:flex gap-3">
                    <button onClick={() => go((index - 1 + len) % len)} aria-label="Previous" className="px-4 py-2 rounded-md bg-white/6 text-white hover:bg-white/10 transition">Prev</button>
                    <button onClick={() => go((index + 1) % len)} aria-label="Next" className="px-4 py-2 rounded-md bg-gradient-to-r from-[#373097] to-[#37309767] text-white shadow">Next</button>
                </div>
            </div>

            <div ref={containerRef} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#1a2329] to-[#1a23294d] shadow-2xl">
                <div className="flex transition-transform duration-700 ease-[cubic-bezier(.2,.9,.3,1)]" style={{ transform: `translateX(-${index * 100}%)` }}>
                    {themes.map((t) => (
                        <article key={t.id} className="min-w-full flex flex-col md:flex-row items-stretch gap-6">
                            <div className="w-full md:w-1/2 relative h-56 md:h-[420px] flex-shrink-0 bg-gradient-to-br from-gray-800/40 to-black/10">
                                {/* image container scales responsively and keeps clarity on mobile */}
                                <div className="absolute inset-0 p-6 md:p-10 flex items-center justify-center">
                                    <div className="w-full h-full rounded-xl overflow-hidden bg-black/10 flex items-center justify-center">
                                        <Image src={t.src} alt={t.title} width={900} height={600} className="object-contain p-6 md:p-10" />
                                    </div>
                                </div>
                                <div className="absolute left-4 top-4 px-3 py-1 rounded-md bg-black/40 text-xs text-white/90">{t.title}</div>
                            </div>

                            <div className="flex-1 p-6 md:p-10 flex flex-col justify-between">
                                <div>
                                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">{t.title}</h3>
                                    <p className="text-white/75 text-sm md:text-base leading-relaxed">{t.desc}</p>
                                </div>

                                <div className="mt-6 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <button onClick={() => go((index - 1 + len) % len)} className="cursor-pointer hover:scale-110 transition px-3 py-2 rounded-md bg-white/6 text-white hover:bg-white/10">Prev</button>
                                        <button onClick={() => go((index + 1) % len)} className="cursor-pointer hover:scale-110 transition px-3 py-2 rounded-md bg-gradient-to-r from-[#373097] to-[#37309767] text-white shadow">Next</button>
                                    </div>

                                    <div className="hidden md:flex items-center gap-2">
                                        {themes.map((_, i) => (
                                            <button key={i} onClick={() => go(i)} aria-label={`Go to ${i}`} className={`w-3 h-3 rounded-full ${i === index ? 'bg-indigo-400' : 'bg-white/30'}`} />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                {/* mobile dots centered */}
                <div className="md:hidden absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                    {themes.map((_, i) => (
                        <button key={i} onClick={() => go(i)} aria-label={`Go to ${i}`} className={`w-2.5 h-2.5 rounded-full ${i === index ? 'bg-indigo-400' : 'bg-white/30'}`} />
                    ))}
                </div>
            </div>
        </section>
    )
}