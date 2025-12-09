import React from "react";
import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-[#1a1a1a] text-white py-10 md:py-16 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-6">
                {/* Mobile: Single column, Desktop: 4 columns */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
                    {/* Logo y descripción */}
                    <div className="text-center md:text-left">
                        <span className="text-2xl font-serif font-bold tracking-tight text-white mb-3 block">
                            Oxapampa<span className="text-eco-light">Lodge</span>
                        </span>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Experiencias inolvidables en el corazón de la selva central del Perú.
                        </p>
                    </div>

                    {/* Explorar */}
                    <div className="text-center md:text-left">
                        <h4 className="text-base md:text-lg font-bold mb-3 md:mb-4 text-eco-light">Explorar</h4>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li><Link href="/" className="hover:text-white transition-colors">Inicio</Link></li>
                            <li><Link href="/habitaciones" className="hover:text-white transition-colors">Habitaciones</Link></li>
                            <li><Link href="/servicios" className="hover:text-white transition-colors">Servicios</Link></li>
                            <li><Link href="/galeria" className="hover:text-white transition-colors">Galería</Link></li>
                            <li><Link href="/nosotros" className="hover:text-white transition-colors">Nosotros</Link></li>
                            <li><Link href="/contacto" className="hover:text-white transition-colors">Contacto</Link></li>
                        </ul>
                    </div>

                    {/* Contacto */}
                    <div className="text-center md:text-left">
                        <h4 className="text-base md:text-lg font-bold mb-3 md:mb-4 text-eco-light">Contacto</h4>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li>Km 5 Carretera Oxapampa</li>
                            <li>Pasco, Perú</li>
                            <li>+51 987 654 321</li>
                            <li>reservas@oxalodge.com</li>
                        </ul>
                    </div>

                    {/* Redes Sociales */}
                    <div className="text-center md:text-left">
                        <h4 className="text-base md:text-lg font-bold mb-3 md:mb-4 text-eco-light">Síguenos</h4>
                        <div className="flex gap-3 justify-center md:justify-start">
                            <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-eco-light hover:text-eco-dark transition-colors">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-eco-light hover:text-eco-dark transition-colors">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-eco-light hover:text-eco-dark transition-colors">
                                <Twitter size={18} />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-white/10 text-center">
                    <p className="text-gray-500 text-xs md:text-sm">
                        &copy; {new Date().getFullYear()} Oxapampa Ecolodge. Todos los derechos reservados.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
