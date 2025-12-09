"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ImageModal from "./ImageModal";

// Categorías para filtrar
const categories = ["Todos", "Habitaciones", "Exteriores", "Restaurante", "Actividades"];

// Datos de ejemplo para la galería (Placeholders)
const galleryImages = [
    {
        id: 1,
        category: "Habitaciones",
        src: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=2070&auto=format&fit=crop",
        alt: "Habitación Estándar",
        description: "Nuestras habitaciones estándar ofrecen confort y vistas al jardín.",
    },
    {
        id: 2,
        category: "Exteriores",
        src: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=2074&auto=format&fit=crop",
        alt: "Jardines del Ecolodge",
        description: "Relájate paseando por nuestros extensos jardines naturales.",
    },
    {
        id: 3,
        category: "Restaurante",
        src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop",
        alt: "Cocina Local",
        description: "Disfruta de la mejor gastronomía de Oxapampa con ingredientes orgánicos.",
    },
    {
        id: 4,
        category: "Actividades",
        src: "https://images.unsplash.com/photo-1533692328991-08159ff19fca?q=80&w=2069&auto=format&fit=crop",
        alt: "Caminatas",
        description: "Explora los senderos cercanos y conecta con la naturaleza.",
    },
    {
        id: 5,
        category: "Habitaciones",
        src: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?q=80&w=1974&auto=format&fit=crop",
        alt: "Cabaña Premium",
        description: "Lujo y privacidad en nuestras cabañas premium con jacuzzi.",
    },
    {
        id: 6,
        category: "Exteriores",
        src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=2070&auto=format&fit=crop",
        alt: "Vista Panorámica",
        description: "Despierta cada mañana con vistas impresionantes de las montañas.",
    },
    {
        id: 7,
        category: "Restaurante",
        src: "https://images.unsplash.com/photo-1550966871-3ed3c47e7421?q=80&w=2070&auto=format&fit=crop",
        alt: "Desayuno Buffet",
        description: "Empieza el día con nuestro desayuno buffet completo.",
    },
    {
        id: 8,
        category: "Actividades",
        src: "https://images.unsplash.com/photo-1596328224675-8ceac62a5b67?q=80&w=2024&auto=format&fit=crop",
        alt: "Fogata Nocturna",
        description: "Noches mágicas bajo las estrellas junto a la fogata.",
    },
    {
        id: 9,
        category: "Habitaciones",
        src: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=2070&auto=format&fit=crop",
        alt: "Interior Detallado",
        description: "Detalles en madera y artesanía local en cada habitación.",
    },
];

const GalleryGrid = () => {
    const [filter, setFilter] = useState("Todos");
    const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const filteredImages =
        filter === "Todos"
            ? galleryImages
            : galleryImages.filter((img) => img.category === filter);

    const openModal = (img: typeof galleryImages[0]) => {
        setSelectedImage(img);
        setIsModalOpen(true);
    };

    return (
        <section className="pt-16 pb-32 px-6 md:px-12 bg-eco-gray min-h-screen">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <h1 className="text-5xl md:text-6xl font-serif text-eco-dark font-bold mb-6">Nuestra Galería</h1>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                        Un recorrido visual por la magia de la selva central, nuestras instalaciones y los momentos inolvidables que te esperan.
                    </p>
                </div>

                {/* Filtros */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wide transition-all duration-300 ${filter === cat
                                ? "bg-eco-dark text-white shadow-lg transform scale-105"
                                : "bg-white text-gray-500 border border-gray-200 hover:bg-gray-50"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Grid de Imágenes */}
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    <AnimatePresence>
                        {filteredImages.map((img) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.4 }}
                                key={img.id}
                                className="group relative h-72 rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500"
                                onClick={() => openModal(img)}
                            >
                                <img
                                    src={img.src}
                                    alt={img.alt}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-300 flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transform transition-all">
                                    <span className="text-eco-light text-xs font-bold uppercase tracking-wider mb-2">{img.category}</span>
                                    <h3 className="text-white text-2xl font-serif font-bold">{img.alt}</h3>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>

            <ImageModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                imageSrc={selectedImage?.src || ""}
                imageAlt={selectedImage?.alt || ""}
                description={selectedImage?.description}
            />
        </section>
    );
};

export default GalleryGrid;
