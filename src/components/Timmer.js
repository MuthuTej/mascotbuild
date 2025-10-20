"use client"

import React, { useEffect, useState, useRef } from 'react'

function Digit({ value }) {
    const ref = useRef(value)
    const [display, setDisplay] = useState(value)
    const [anim, setAnim] = useState(false)

    useEffect(() => {
        if (value !== ref.current) {
            ref.current = value
            setAnim(true)
            setDisplay(value)
            const t = setTimeout(() => setAnim(false), 420)
            return () => clearTimeout(t)
        }
    }, [value])

    return (
        <div className="w-20 h-20 bg-white/6 rounded-lg flex items-center justify-center text-3xl font-bold text-white overflow-hidden relative border-2 border-dashed border-white">
            <div className={`absolute inset-0 flex items-center justify-center transition-transform duration-400 ${anim ? 'translate-y-0 animate-slide-up' : ''}`}>
                {display}
            </div>
        </div>
    )
}

export default function Timmer({ targetDate }) {
    const [now, setNow] = useState(new Date())

    useEffect(() => {
        const id = setInterval(() => setNow(new Date()), 1000)
        return () => clearInterval(id)
    }, [])

    const target = targetDate ? new Date(targetDate) : (() => {
        const d = new Date(); d.setDate(d.getDate() + 7); d.setHours(10, 0, 0, 0); return d
    })()

    const diff = Math.max(0, Math.floor((target - now) / 1000))
    const days = Math.floor(diff / (60 * 60 * 24))
    const hours = Math.floor((diff / (60 * 60)) % 24)
    const minutes = Math.floor((diff / 60) % 60)
    const seconds = Math.floor(diff % 60)

    return (
        <div className="">

            <div className="mt-6 grid grid-cols-4 gap-4">
                <Digit value={String(days).padStart(2, '0')} />
                <Digit value={String(hours).padStart(2, '0')} />
                <Digit value={String(minutes).padStart(2, '0')} />
                <Digit value={String(seconds).padStart(2, '0')} />
            </div>
        </div>
    )
}

