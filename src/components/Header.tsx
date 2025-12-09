"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

const navItems = [
    { name: "Inicio", path: "/" },
    { name: "Habitaciones", path: "/habitaciones" },
    { name: "Servicios", path: "/servicios" },
    { name: "Galería", path: "/galeria" },
    { name: "Nosotros", path: "/nosotros" },
    { name: "Contacto", path: "/contacto" },
];

const Header = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const pathname = usePathname();
    const isHome = pathname === "/";

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close menu on navigation
    useEffect(() => {
        setMenuOpen(false);
    }, [pathname]);

    // Prevent body scroll when menu is open
    useEffect(() => {
        if (menuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [menuOpen]);

    // Always opaque on subpages, transparent-to-opaque on home
    const headerStyle = !isHome || scrolled
        ? "bg-white/90 backdrop-blur-md shadow-sm py-4"
        : "bg-transparent text-white py-6";

    const textColor = !isHome || scrolled ? "text-eco-dark" : "text-white";

    return (
        <>
            <header
                className={cn(
                    "fixed top-0 left-0 right-0 transition-all duration-500 px-6 md:px-12 flex items-center justify-between",
                    headerStyle,
                    menuOpen ? "z-[60] bg-transparent" : "z-50"
                )}
            >
                <div className="flex items-center gap-2 z-[70]">
                    <Link href="/">
                        <span className={cn(
                            "text-2xl font-serif font-bold tracking-tight transition-colors",
                            menuOpen ? "text-white" : textColor
                        )}>
                            Oxapampa<span className="text-eco-light">Lodge</span>
                        </span>
                    </Link>
                </div>

                {/* Desktop Nav */}
                <nav className={cn("hidden md:flex items-center gap-8 font-medium transition-colors", textColor)}>
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.path}
                            className={cn(
                                "hover:text-eco-light transition-colors text-sm tracking-wide relative group",
                                pathname === item.path && "text-eco-light font-bold"
                            )}
                        >
                            {item.name}
                            <span className={cn(
                                "absolute -bottom-1 left-0 h-0.5 bg-eco-light transition-all duration-300",
                                pathname === item.path ? "w-full" : "w-0 group-hover:w-full"
                            )} />
                        </Link>
                    ))}
                </nav>

                <div className="hidden md:block">
                    <Link href="/habitaciones">
                        <button className="px-6 py-2 bg-eco-dark text-white rounded-full text-sm font-semibold hover:bg-eco-dark/90 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                            Reservar Ahora
                        </button>
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <div className="md:hidden z-[70]">
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="p-2 transition-colors text-white"
                    >
                        {menuOpen ? <X size={28} /> : <Menu size={28} className={textColor} />}
                    </button>
                </div>
            </header>

            {/* Mobile Overlay */}
            {menuOpen && (
                <div className="fixed inset-0 bg-eco-dark z-50 flex flex-col items-center justify-center space-y-8 text-white md:hidden">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.path}
                            className={cn(
                                "text-3xl font-serif",
                                pathname === item.path && "text-eco-light underline decoration-2 underline-offset-8"
                            )}
                            onClick={() => setMenuOpen(false)}
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>
            )}
        </>
    );
};

export default Header;
