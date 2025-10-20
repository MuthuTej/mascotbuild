"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaInstagram, FaDiscord } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";


export default function SideNav({ initialOpen = false }) {
    const [open, setOpen] = useState(initialOpen);

    useEffect(() => {
        // prevent body scroll when open
        if (open) document.body.style.overflow = "hidden";
        else document.body.style.overflow = "";
        return () => (document.body.style.overflow = "");
    }, [open]);

    return (
        <>
            {/* Menu button */}
            <button
                aria-label="Open menu"
                onClick={() => setOpen(true)}
                className="p-2 bg-foreground text-background rounded-md shadow-lg cursor-pointer"
                style={{ backdropFilter: "saturate(120%) blur(4px)" }}
            >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 6H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M3 12H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M3 18H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>

            {/* Overlay */}
            <div
                onClick={() => setOpen(false)}
                className={`fixed inset-0 bg-[#0a0a0a]/40 transition-opacity ${open ? "opacity-100 pointer-events-auto z-40" : "opacity-0 pointer-events-none"}`}
                aria-hidden={!open}
            />

            {/* Side panel - slides from right to left */}
            <aside
                className={`fixed top-0 right-0 h-full w-[min(420px,90vw)] bg-background shadow-2xl transform transition-transform duration-300 ease-in-out ${open ? "translate-x-0 z-50" : "translate-x-[110%]"}`}
                aria-hidden={!open}
            >
                <div className="p-6 mt-5 flex items-center justify-between">
                    <div className="flex items-center gap-3 border-2 px-5 py-3 border-dashed">
                        <Image src='/a.png' alt="logo" width={36} height={36} />
                        <div className="font-semibold">Asymmetric</div>
                    </div>
                    {/* Close button */}
                    <button aria-label="Close menu" onClick={() => setOpen(false)} className="p-2 rounded-md cursor-pointer">
                        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M6 18L18 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>

                <nav className="p-6">
                    <ul className="flex flex-col gap-3">
                        <li>
                            <Link href="/" className="block px-4 py-3 rounded hover:bg-white/5 hover:scale-105 transition">Home</Link>
                        </li>
                        <li>
                            <Link href="/about" className="block px-4 py-3 rounded hover:bg-white/5 hover:scale-105 transition">About</Link>
                        </li>
                        <li>
                            <Link href="/gallery" className="block px-4 py-3 rounded hover:bg-white/5 hover:scale-105 transition">Gallery</Link>
                        </li>
                        <li>
                            <a href="#" className="block px-4 py-3 rounded hover:bg-white/5 hover:scale-105 transition">Contact</a>
                        </li>
                    </ul>
                </nav>

                <div className="p-6 border-t-2 border-dashed flex flex-col absolute bottom-0 left-0 right-0">
                    <div className="text-sm text-muted-foreground">Follow us</div>
                    <marquee className="mt-3">
                        <div className="flex gap-3">
                            <a className="w-12 h-12 text-xl cursor-pointer rounded-full bg-white/7 flex items-center justify-center"><FaXTwitter /></a>
                            <a className="w-12 h-12 text-xl cursor-pointer rounded-full bg-white/7 flex items-center justify-center"><FaInstagram /></a>
                            <a className="w-12 h-12 text-xl cursor-pointer rounded-full bg-white/7 flex items-center justify-center"><FaDiscord /></a>
                        </div>
                    </marquee>
                </div>
            </aside>
        </>
    );
}
