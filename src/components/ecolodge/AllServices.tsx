"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Wifi, Car, Trees, Coffee, Utensils, Mountain, Calendar, Sparkles } from "lucide-react";
import ServiceDetailModal from "./ServiceDetailModal";

const allServices = [
    {
        icon: Wifi,
        name: "Wifi Starlink",
        desc: "Conexión satelital de alta velocidad en medio del bosque.",
        details: ["Disponible en todas las habitaciones", "Alta velocidad para streaming", "Cobertura en áreas comunes", "Soporte técnico 24/7"],
        image: "https://images.unsplash.com/photo-1544197150-b99a580bbcbf?q=80&w=2071&auto=format&fit=crop"
    },
    {
        icon: Car,
        name: "Estacionamiento",
        desc: "Espacio seguro y vigilado para tu vehículo.",
        details: ["Aparcamiento privado gratuito", "Vigilancia por cámaras", "Acceso directo al lobby", "Ayuda con equipaje"],
        image: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=2070&auto=format&fit=crop"
    },
    {
        icon: Trees,
        name: "Áreas Verdes",
        desc: "Más de 5 hectáreas de bosque privado para explorar.",
        details: ["Senderos señalizados", "Zonas de meditación", "Avistamiento de aves", "Jardines botánicos"],
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2070&auto=format&fit=crop"
    },
    {
        icon: Coffee,
        name: "Desayuno Local",
        desc: "Productos frescos de la región: café, quesos y frutas.",
        details: ["Buffet asistido", "Opciones vegetarianas", "Café de Villa Rica ilimitado", "Panes artesanales"],
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop"
    },
    // Expanded Services
    {
        icon: Utensils,
        name: "Restaurante Gourmet",
        desc: "Fusión de sabores austro-alemanes y selva peruana.",
        details: ["Carta variada", "Cenas románticas", "Bar con tragos exóticos", "Vista panorámica"],
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop"
    },
    {
        icon: Mountain,
        name: "Tours y Trekking",
        desc: "Excursiones guiadas a cataratas y reservas cercanas.",
        details: ["Guías locales expertos", "Transporte incluido", "Rutas personalizadas", "Box lunch disponible"],
        image: "https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=2070&auto=format&fit=crop"
    },
    {
        icon: Sparkles,
        name: "Spa y Bienestar",
        desc: "Masajes relajantes y terapias con productos naturales.",
        details: ["Masajes descontracturantes", "Sauna seco", "Baños de flores", "Yoga al amanecer"],
        image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2070&auto=format&fit=crop"
    },
    {
        icon: Calendar,
        name: "Eventos Privados",
        desc: "Organizamos tu boda o retiro corporativo en la selva.",
        details: ["Salón de conferencias", "Catering exclusivo", "Decoración temática", "Alojamiento para grupos"],
        image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop"
    },
];

const AllServices = () => {
    const [selectedService, setSelectedService] = useState<typeof allServices[0] | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleOpenModal = (service: typeof allServices[0]) => {
        setSelectedService(service);
        setIsModalOpen(true);
    };

    return (
        <section className="pt-16 pb-32 px-6 md:px-12 bg-eco-gray min-h-screen">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <h1 className="text-5xl md:text-6xl font-serif text-eco-dark font-bold mb-6">Nuestros Servicios</h1>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                        Diseñamos cada detalle para que tu estadía sea inolvidable. Desde la gastronomía hasta el bienestar, todo está pensado en ti.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {allServices.map((service, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl transition-all duration-300 group flex flex-col items-center text-center h-full"
                        >
                            <div className="w-20 h-20 bg-eco-dark/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-eco-dark group-hover:text-white transition-colors duration-300">
                                <service.icon size={36} />
                            </div>
                            <h3 className="text-2xl font-serif font-bold text-eco-dark mb-3">{service.name}</h3>
                            <p className="text-gray-500 text-sm mb-6 flex-1">{service.desc}</p>

                            <button
                                onClick={() => handleOpenModal(service)}
                                className="px-6 py-2 border border-eco-dark text-eco-dark rounded-full text-sm font-bold hover:bg-eco-dark hover:text-white transition-colors"
                            >
                                Ver Detalles
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>

            <ServiceDetailModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                service={selectedService}
            />
        </section>
    );
};

export default AllServices;
