import React, { useEffect, useMemo, useState } from "react";
import Logo from "../assets/logo-coffe.png";
import { FaBars, FaTimes, FaCalendarAlt } from "react-icons/fa";

type MenuItem = { id: number; name: string; href: string };

const MENUS: MenuItem[] = [
    { id: 1, name: "Home", href: "/#" },
    { id: 2, name: "Cerita Kami", href: "/#Cerita-Kami" },
    { id: 3, name: "Services", href: "/#Services" },
    { id: 4, name: "Menu", href: "/#Menu" },
    { id: 5, name: "Contact", href: "/#Contact" },
];

const Navbar: React.FC = () => {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        if (!open) return;
        const original = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = original;
        };
    }, [open]);

    const headerClass = useMemo(() => {
        const base = "fixed top-0 left-0 w-full z-50 transition-all duration-300";
        if (!scrolled) return `${base} bg-transparent`;
        return `${base} bg-secondary/90 backdrop-blur border-b border-white/10 shadow-sm`;
    }, [scrolled]);

    const desktopLinkClass =
        "text-white/85 hover:text-white hover:bg-white/10";

    return (
        <>
            <header className={headerClass}>
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="h-16 flex items-center justify-between">
                        {/* Logo */}
                        <a href="/#" className="flex items-center gap-2">
                            <img src={Logo} alt="Coffein Logo" className="w-10 sm:w-11" />
                            <span className="text-xl sm:text-2xl font-bold tracking-wider text-white">
                                Coffein
                            </span>
                        </a>

                        {/* Desktop menu */}
                        <nav className="hidden md:block">
                            <ul className="flex items-center gap-2">
                                {MENUS.map((menu) => (
                                    <li key={menu.id}>
                                        <a
                                            href={menu.href}
                                            className={`rounded-full px-4 py-2 text-[15px] font-semibold transition ${desktopLinkClass}`}
                                        >
                                            {menu.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        {/* Reserve desktop + hamburger mobile */}
                        <div className="flex items-center gap-2">
                            <a
                                href="/#booking"
                                className="hidden sm:inline-flex items-center gap-2 rounded-full px-4 h-10 text-sm font-semibold text-white border border-white/25 bg-white/10 hover:bg-white/15 transition"
                            >
                                <FaCalendarAlt className="text-sm" />
                                Reserve
                            </a>

                            <button
                                type="button"
                                className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/25 bg-white/10 text-white hover:bg-white/15 transition"
                                onClick={() => setOpen(true)}
                                aria-label="Open Menu"
                            >
                                <FaBars />
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* FULLSCREEN MOBILE MENU (Tone mengikuti tema kamu) */}
            {open && (
                <div className="md:hidden fixed inset-0 z-[60]">
                    <div className="h-full w-full bg-secondary text-white">
                        <div className="mx-auto max-w-7xl px-4 sm:px-6">
                            <div className="h-16 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <img src={Logo} alt="Coffein" className="w-10" />
                                    <span className="text-lg font-bold tracking-wide">
                                        Coffein
                                    </span>
                                </div>

                                <button
                                    type="button"
                                    className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/15 transition"
                                    onClick={() => setOpen(false)}
                                    aria-label="Close Menu"
                                >
                                    <FaTimes className="text-xl" />
                                </button>
                            </div>
                        </div>

                        {/* Menu list */}
                        <div className="mx-auto max-w-7xl px-6 sm:px-10 pt-10">
                            <nav>
                                <ul className="space-y-7">
                                    {MENUS.map((menu) => (
                                        <li key={menu.id}>
                                            <a
                                                href={menu.href}
                                                onClick={() => setOpen(false)}
                                                className="group flex items-center justify-between py-2 text-2xl font-semibold tracking-wide text-white hover:text-white transition"
                                            >
                                                <span className="group-hover:translate-x-1 transition-transform">
                                                    {menu.name}
                                                </span>
                                                <span className="text-white/40 group-hover:text-white/60 transition">
                                                    ›
                                                </span>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </nav>

                            {/* Footer actions */}
                            <div className="mt-14">
                                <a
                                    href="/#booking"
                                    onClick={() => setOpen(false)}
                                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:opacity-95 transition"
                                >
                                    <FaCalendarAlt />
                                    Reserve
                                </a>

                                <div className="mt-8 text-sm text-white/70">
                                    <p className="font-semibold text-white/80">Info</p>
                                    <p className="mt-2">
                                        Jam buka: 09:00 – 22:00 • Lokasi: Semarang
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Navbar;
