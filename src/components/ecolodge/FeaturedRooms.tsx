"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import RoomDetailModal from "./RoomDetailModal";

const rooms = [
    {
        id: 1,
        name: "Habitación Estándar",
        price: "S/ 250",
        desc: "Confort y calidez para parejas o viajeros solos. Vista al jardín.",
        image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=2070&auto=format&fit=crop",
    },
    {
        id: 2,
        name: "Cabaña Premium",
        price: "S/ 450",
        desc: "Espacio amplio con vista panorámica y jacuzzi privado. Ideal para familias.",
        image: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?q=80&w=1974&auto=format&fit=crop", // New Image
    },
];

const FeaturedRooms = () => {
    const [selectedRoom, setSelectedRoom] = useState<typeof rooms[0] | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleOpenModal = (room: typeof rooms[0]) => {
        setSelectedRoom(room);
        setIsModalOpen(true);
    };

    return (
        <section id="habitaciones" className="py-24 px-6 md:px-12 bg-eco-gray">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="text-eco-light font-bold uppercase tracking-widest text-sm">Nuestro Alojamiento</span>
                    <h2 className="text-4xl md:text-5xl font-serif text-eco-dark mt-2 font-bold">Descansa en el Paraíso</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {rooms.map((room, i) => (
                        <motion.div
                            key={room.id}
                            initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="group relative overflow-hidden rounded-3xl bg-white shadow-lg flex flex-col"
                        >
                            <div className="relative h-80 overflow-hidden">
                                <img
                                    src={room.image}
                                    alt={room.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-4 py-2 rounded-full font-bold text-eco-dark shadow-sm">
                                    Desde {room.price}
                                </div>
                            </div>
                            <div className="p-8 flex-1 flex flex-col">
                                <h3 className="text-3xl font-serif text-eco-dark mb-2">{room.name}</h3>
                                <p className="text-gray-600 mb-6 line-clamp-2">{room.desc}</p>
                                <div className="mt-auto">
                                    <button
                                        onClick={() => handleOpenModal(room)}
                                        className="text-eco-dark font-bold border-b-2 border-eco-dark pb-1 hover:text-eco-light hover:border-eco-light transition-colors"
                                    >
                                        Ver Detalles
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <a
                        href="/habitaciones"
                        className="inline-block px-10 py-4 bg-transparent border-2 border-eco-dark text-eco-dark font-bold rounded-full hover:bg-eco-dark hover:text-white transition-all duration-300 transform hover:-translate-y-1 shadow-sm hover:shadow-lg uppercase tracking-widest text-sm"
                    >
                        Ver más Habitaciones
                    </a>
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

export default FeaturedRooms;
