"use client";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Wifi, Coffee, Wind, Check } from "lucide-react";

interface RoomDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    room: {
        name: string;
        image: string;
        price: string;
        desc: string;
    } | null;
}

const RoomDetailModal = ({ isOpen, onClose, room }: RoomDetailModalProps) => {
    if (!room) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 50 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 50 }}
                        className="fixed inset-0 z-[70] flex items-center justify-center p-4 pointer-events-none"
                    >
                        <div className="bg-white pointer-events-auto w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]">
                            {/* Image Side */}
                            <div className="w-full md:w-1/2 relative h-64 md:h-auto">
                                <img src={room.image} alt={room.name} className="absolute inset-0 w-full h-full object-cover" />
                                <button onClick={onClose} className="absolute top-4 left-4 bg-white/20 hover:bg-white/40 p-2 rounded-full text-white md:hidden backdrop-blur-md">
                                    <X size={20} />
                                </button>
                                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent text-white md:hidden">
                                    <h2 className="text-2xl font-serif font-bold">{room.name}</h2>
                                    <p className="font-medium">{room.price} <span className="text-sm font-normal opacity-80">/ noche</span></p>
                                </div>
                            </div>

                            {/* Content Side */}
                            <div className="w-full md:w-1/2 p-8 md:p-10 flex flex-col overflow-y-auto">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="hidden md:block">
                                        <h2 className="text-3xl font-serif font-bold text-eco-dark mb-1">{room.name}</h2>
                                        <p className="text-xl text-eco-light font-semibold">{room.price} <span className="text-sm text-gray-500 font-normal">/ noche</span></p>
                                    </div>
                                    <button onClick={onClose} className="hidden md:block p-2 text-gray-400 hover:text-eco-dark transition-colors">
                                        <X size={24} />
                                    </button>
                                </div>

                                <p className="text-gray-600 leading-relaxed mb-8">
                                    {room.desc} Disfruta de una experiencia inigualable con todas las comodidades que necesitas para desconectarte del mundo y reconectar contigo mismo.
                                </p>

                                <h4 className="font-bold text-eco-dark uppercase text-xs tracking-widest mb-4">Comodidades</h4>
                                <div className="grid grid-cols-2 gap-4 mb-8">
                                    <div className="flex items-center gap-3 text-gray-600 text-sm">
                                        <Wifi size={18} className="text-eco-light" />
                                        <span>Wifi de Alta Velocidad</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-gray-600 text-sm">
                                        <Coffee size={18} className="text-eco-light" />
                                        <span>Desayuno a la carta</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-gray-600 text-sm">
                                        <Wind size={18} className="text-eco-light" />
                                        <span>Ventilación Natural</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-gray-600 text-sm">
                                        <Check size={18} className="text-eco-light" />
                                        <span>Baño Privado</span>
                                    </div>
                                </div>

                                <div className="mt-auto pt-6 border-t border-gray-100 flex gap-4">
                                    <button className="flex-1 bg-eco-dark text-white py-3 rounded-xl font-bold hover:bg-eco-dark/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
                                        Reservar Ahora
                                    </button>
                                    <button className="flex-1 border border-eco-dark text-eco-dark py-3 rounded-xl font-bold hover:bg-eco-gray transition-colors">
                                        Ver Galería
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default RoomDetailModal;
