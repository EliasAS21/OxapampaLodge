"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import RoomDetailModal from "./RoomDetailModal";

const allRooms = [
    {
        id: 1,
        name: "Habitación Estándar",
        price: "S/ 250",
        desc: "Confort y calidez para parejas o viajeros solos. Vista al jardín interno y acceso rápido a áreas comunes.",
        image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=2070&auto=format&fit=crop",
    },
    {
        id: 2,
        name: "Cabaña Premium",
        price: "S/ 450",
        desc: "Espacio amplio con vista panorámica y jacuzzi privado. Ideal para familias o escapadas románticas de lujo.",
        image: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?q=80&w=1974&auto=format&fit=crop",
    },
    {
        id: 3,
        name: "Bungalow Familiar",
        price: "S/ 600",
        desc: "Alojamiento espacioso para grupos o familias numerosas. Cuenta con kitchenette y sala de estar privada.",
        image: "https://images.unsplash.com/photo-1587061949409-02df41d5e562?q=80&w=2070&auto=format&fit=crop",
    },
    {
        id: 4,
        name: "Suite Mirador",
        price: "S/ 550",
        desc: "Ubicada en la parte más alta del lodge, ofrece las mejores vistas del valle de Oxapampa. Privacidad total.",
        image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=2049&auto=format&fit=crop",
    },
];

const AllRooms = () => {
    const [selectedRoom, setSelectedRoom] = useState<typeof allRooms[0] | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleOpenModal = (room: typeof allRooms[0]) => {
        setSelectedRoom(room);
        setIsModalOpen(true);
    };

    return (
        <section className="pt-16 pb-32 px-6 md:px-12 bg-white">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <h1 className="text-5xl md:text-6xl font-serif text-eco-dark font-bold mb-6">Nuestras Habitaciones</h1>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                        Elige el espacio perfecto para tu descanso. Cada una de nuestras habitaciones está diseñada para conectarte con la naturaleza sin sacrificar el confort.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    {allRooms.map((room, i) => (
                        <motion.div
                            key={room.id}
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            className="group flex flex-col bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow"
                        >
                            <div className="relative h-80 overflow-hidden">
                                <img
                                    src={room.image}
                                    alt={room.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-4 py-2 rounded-full font-bold text-eco-dark shadow-sm">
                                    Desde {room.price}
                                </div>
                            </div>
                            <div className="p-8 flex-1 flex flex-col">
                                <div className="flex justify-between items-baseline mb-4">
                                    <h3 className="text-3xl font-serif text-eco-dark">{room.name}</h3>
                                </div>
                                <p className="text-gray-600 mb-8 leading-relaxed flex-1">{room.desc}</p>

                                <button
                                    onClick={() => handleOpenModal(room)}
                                    className="w-full py-4 border-2 border-eco-dark text-eco-dark font-bold rounded-xl hover:bg-eco-dark hover:text-white transition-all duration-300"
                                >
                                    Ver Detalles y Reservar
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <RoomDetailModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                room={selectedRoom}
            />
        </section>
    );
};

export default AllRooms;
