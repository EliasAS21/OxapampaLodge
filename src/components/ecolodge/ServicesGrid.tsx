"use client";
import React from "react";
import { Wifi, Car, Trees, Coffee } from "lucide-react";

const services = [
    { icon: Wifi, name: "Wifi Starlink" },
    { icon: Car, name: "Estacionamiento" },
    { icon: Trees, name: "Áreas Verdes" },
    { icon: Coffee, name: "Desayuno Local" },
];

const ServicesGrid = () => {
    return (
        <section id="servicios" className="py-20 bg-eco-dark text-white">
            <div className="max-w-6xl mx-auto px-6 text-center">
                <h2 className="text-3xl font-serif mb-12">Servicios Incluidos</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {services.map((s, i) => (
                        <div key={i} className="flex flex-col items-center gap-4 group cursor-default">
                            <div className="p-4 border border-white/20 rounded-full group-hover:bg-white group-hover:text-eco-dark transition-all duration-300">
                                <s.icon size={32} />
                            </div>
                            <span className="font-medium tracking-wide">{s.name}</span>
                        </div>
                    ))}
                </div>

                <div className="mt-16">
                    <a
                        href="/servicios"
                        className="inline-block px-10 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-eco-dark transition-all duration-300 transform hover:-translate-y-1 shadow-sm uppercase tracking-widest text-sm"
                    >
                        Ver más Servicios
                    </a>
                </div>
            </div>
        </section>
    );
};

export default ServicesGrid;
