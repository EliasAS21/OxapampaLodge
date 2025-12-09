"use client";
import React from "react";
import { MapPin } from "lucide-react";

const LocationMap = () => {
    return (
        <section className="bg-eco-gray py-0 grid grid-cols-1 md:grid-cols-2">
            <div className="p-16 md:p-32 flex flex-col justify-center items-start">
                <span className="text-eco-light font-bold uppercase tracking-widest text-sm mb-4">Sobre Nosotros</span>
                <h2 className="text-4xl font-serif text-eco-dark font-bold mb-6">Tu refugio en Oxapampa</h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                    Somos un hospedaje ecológico ubicado en el corazón de Oxapampa.
                    Diseñado para que disfrutes naturaleza, descanso y la mejor atención,
                    respetando el entorno que nos rodea.
                </p>
                <button className="px-8 py-3 border-2 border-eco-dark text-eco-dark font-bold hover:bg-eco-dark hover:text-white transition-colors rounded-lg">
                    Conocer Más
                </button>
            </div>

            <div className="relative h-[400px] md:h-auto w-full bg-gray-300">
                {/* Google Maps Embed Placeholder */}
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31355.76673678037!2d-75.41999999999999!3d-10.575!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91090623a48e789f%3A0x6b5e1c0c6c0c0c0!2sOxapampa%2C%20Peru!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: "grayscale(20%)" }}
                    allowFullScreen={true}
                    loading="lazy"
                    title="Mapa Oxapampa"
                ></iframe>
                <div className="absolute bottom-6 left-6 bg-white p-4 rounded-lg shadow-lg flex items-center gap-3">
                    <div className="bg-eco-dark p-2 rounded-full text-white">
                        <MapPin size={20} />
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 uppercase font-bold">Ubicación</p>
                        <p className="text-sm font-semibold text-eco-dark">Oxapampa - Pasco - Perú</p>
                    </div>
                    <a href="#" className="ml-2 text-xs text-eco-light hover:underline font-bold">
                        Cómo llegar &rarr;
                    </a>
                </div>
            </div>
        </section>
    );
};

export default LocationMap;
