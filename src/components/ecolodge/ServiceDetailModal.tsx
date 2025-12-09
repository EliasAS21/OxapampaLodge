"use client";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2 } from "lucide-react";

interface ServiceDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    service: {
        name: string;
        icon: any;
        desc: string;
        details: string[];
        image?: string;
    } | null;
}

const ServiceDetailModal = ({ isOpen, onClose, service }: ServiceDetailModalProps) => {
    if (!service) return null;

    const Icon = service.icon;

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
                        <div className="bg-white pointer-events-auto w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">

                            {/* Header / Image Area */}
                            <div className="relative h-48 bg-eco-dark flex items-center justify-center overflow-hidden">
                                {service.image && (
                                    <img src={service.image} alt={service.name} className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay" />
                                )}
                                <div className="relative z-10 flex flex-col items-center text-white">
                                    <div className="p-4 bg-white/10 backdrop-blur-md rounded-full mb-3 shadow-lg border border-white/20">
                                        <Icon size={40} className="text-white" />
                                    </div>
                                    <h2 className="text-3xl font-serif font-bold tracking-wide">{service.name}</h2>
                                </div>
                                <button onClick={onClose} className="absolute top-4 right-4 bg-black/20 hover:bg-black/40 p-2 rounded-full text-white transition-colors">
                                    <X size={20} />
                                </button>
                            </div>

                            {/* Content Side */}
                            <div className="p-8 md:p-10 flex flex-col overflow-y-auto bg-eco-gray/30">
                                <p className="text-gray-600 leading-relaxed text-lg mb-8 text-center font-medium">
                                    {service.desc}
                                </p>

                                <h4 className="font-bold text-eco-dark uppercase text-xs tracking-widest mb-6 border-b border-gray-200 pb-2">
                                    Lo que incluye
                                </h4>

                                <ul className="space-y-4 mb-8">
                                    {service.details.map((detail, index) => (
                                        <li key={index} className="flex items-start gap-3 text-gray-700">
                                            <CheckCircle2 className="text-eco-light shrink-0 mt-0.5" size={20} />
                                            <span>{detail}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="mt-auto pt-6 flex justify-center">
                                    <button onClick={onClose} className="px-8 py-3 bg-eco-dark text-white rounded-xl font-bold hover:bg-eco-dark/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
                                        Entendido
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

export default ServiceDetailModal;
