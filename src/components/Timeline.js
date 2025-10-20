"use client"

import React, { useState } from 'react'

const EVENTS = [
    { date: 'Oct 16', title: 'Registration Opens', desc: 'Sign-ups open for teams. Secure your slot early!' },
    { date: 'Nov 1', title: 'Registration Closes', desc: 'Last day to register your team.' },
    { date: 'Nov 8', title: 'Project Submission', desc: 'Upload your project and slides (PPT or PDF).' },
    { date: 'Nov 15', title: 'PPT Evaluation', desc: 'Judges review submitted presentations and shortlist finalists.' },
    { date: 'Nov 22', title: 'Final Day / Demos', desc: 'Finalists present live demos and winners are announced.' },
]

export default function Timeline({ events = EVENTS }) {
    const [expanded, setExpanded] = useState(() => events.map(() => false))

    const toggleExpand = (i) => {
        setExpanded(prev => {
            const next = prev.slice()
            next[i] = !next[i]
            return next
        })
    }

    const allExpanded = expanded.every(Boolean)

    return (
        <section className="max-w-4xl mx-auto px-6 py-10">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-3xl font-extrabold text-white">Hackathon Timeline</h3>
                <div className="flex gap-2">
                    <button onClick={() => setExpanded(events.map(() => !allExpanded))} className="text-sm hover:scale-110 transition hover:bg-[#373097] px-4 py-2 rounded bg-indigo-600 text-white cursor-pointer">{allExpanded ? 'Collapse all' : 'Expand all'}</button>
                </div>
            </div>

            <div className="relative">
                {/* Vertical line */}
                <div className="hidden md:block absolute left-10 top-6 bottom-0 w-0.5 bg-gradient-to-b from-white/30 via-white/10 to-transparent" />

                <ol className="space-y-8 md:pl-24">
                    {events.map((e, i) => (
                        <li key={i} className="flex md:items-start items-center gap-4">
                            <div className="flex-shrink-0">
                                <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-[#373097] to-[#306e97a9] flex items-center justify-center text-white font-semibold shadow-lg">
                                    <div className="text-sm">{e.date}</div>
                                </div>
                            </div>

                            <div className="flex-1">
                                <div className="md:ml-6 p-4 bg-gradient-to-br from-white/6 to-[#37309769] backdrop-blur-sm rounded-xl border border-white/8">
                                    <div className="flex items-center justify-between">
                                        <h4 className="text-lg font-bold text-white">{e.title}</h4>
                                        <div className="text-sm text-white/70">{i === 0 ? 'Upcoming' : (i === events.length - 1 ? 'Final' : 'Milestone')}</div>
                                    </div>
                                    <p className="mt-2 text-sm text-white/70">{e.desc}</p>

                                    <div className="mt-3 flex items-center gap-3">
                                        <button onClick={() => toggleExpand(i)} className="ml-auto text-sm hover:scale-110 transition hover:bg-[#373097] px-4 py-2 rounded bg-gradient-to-r from-indigo-500 to-pink-500 text-white cursor-pointer">{expanded[i] ? 'Hide' : 'Details'}</button>
                                    </div>

                                    {expanded[i] && (
                                        <div className="mt-4 bg-white/4 p-4 rounded-md border border-white/6 text-sm text-white/70">
                                            <p><strong>More details:</strong> This item contains additional info, schedule notes, judging criteria, and resources. Replace this text with real details as needed.</p>
                                            <ul className="mt-2 ml-4 list-disc">
                                                <li>Time: 09:00 - 17:00</li>
                                                <li>Location: Main Hall / Online</li>
                                                <li>Contact: events@asymmetric.example</li>
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </li>
                    ))}
                </ol>

                {/* Mobile timeline line */}
                <div className="md:hidden absolute left-6 top-20 bottom-0 w-0.5 bg-white/10" />
            </div>
        </section>
    )
}
