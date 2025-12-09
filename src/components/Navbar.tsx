import Link from "next/link";
import { Menu, Plane } from "lucide-react";

export function Navbar() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-8">
                <Link href="/" className="flex items-center space-x-2 font-bold text-xl uppercase tracking-wider text-primary">
                    <Plane className="h-6 w-6" />
                    <span>Kimi Aviation</span>
                </Link>
                <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
                    <Link href="#about" className="transition-colors hover:text-primary">
                        Nosotros
                    </Link>
                    <Link href="#services" className="transition-colors hover:text-primary">
                        Servicios
                    </Link>
                    <Link href="#contact" className="transition-colors hover:text-primary">
                        Contacto
                    </Link>
                </nav>
                <button className="md:hidden p-2">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Menú</span>
                </button>
            </div>
        </header>
    );
}
