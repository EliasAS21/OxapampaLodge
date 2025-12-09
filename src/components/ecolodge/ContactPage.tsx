"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";

const ContactPage = () => {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [status, setStatus] = useState<"idle" | "success">("idle");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate submission
        setStatus("success");
        setTimeout(() => setStatus("idle"), 3000);
    };

    return (
        <section className="pt-16 pb-32 px-6 md:px-12 bg-eco-gray min-h-screen">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <h1 className="text-5xl md:text-6xl font-serif text-eco-dark font-bold mb-6">Contáctanos</h1>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                        ¿Tienes dudas o quieres personalizar tu reserva? Estamos aquí para ayudarte a planificar tu escapada perfecta.
                    </p>
                </div>

                <div className="max-w-7xl mx-auto px-6 md:px-12">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                        {/* Contact Info Side */}
                        <div className="space-y-12">
                            <div>
                                <h2 className="text-3xl font-serif text-eco-dark font-bold mb-6">Información de Contacto</h2>
                                <p className="text-gray-600 mb-8">
                                    Visítanos en nuestra oficina principal o escríbenos directamente. Atendemos todos los días de 8:00 am a 8:00 pm.
                                </p>

                                <div className="space-y-6">
                                    <div className="flex items-start gap-4">
                                        <div className="bg-white p-4 rounded-full text-eco-dark shadow-sm"><MapPin size={24} /></div>
                                        <div>
                                            <h4 className="font-bold text-eco-dark">Ubicación</h4>
                                            <p className="text-gray-600">Jr. Los Pinos s/n, Barrio Miraflores, Oxapampa, Pasco, Perú.</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="bg-white p-4 rounded-full text-eco-dark shadow-sm"><Phone size={24} /></div>
                                        <div>
                                            <h4 className="font-bold text-eco-dark">Teléfono / WhatsApp</h4>
                                            <p className="text-gray-600">+51 999 888 777</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="bg-white p-4 rounded-full text-eco-dark shadow-sm"><Mail size={24} /></div>
                                        <div>
                                            <h4 className="font-bold text-eco-dark">Correo Electrónico</h4>
                                            <p className="text-gray-600">reservas@oxapampalodge.com</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-xl font-bold text-eco-dark mb-4">Síguenos</h3>
                                <div className="flex gap-4">
                                    <a href="#" className="p-3 bg-white text-eco-dark rounded-full hover:bg-eco-dark hover:text-white transition-all shadow-sm"><Instagram size={20} /></a>
                                    <a href="#" className="p-3 bg-white text-eco-dark rounded-full hover:bg-eco-dark hover:text-white transition-all shadow-sm"><Facebook size={20} /></a>
                                </div>
                            </div>
                        </div>

                        {/* Form Side */}
                        <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100">
                            <h3 className="text-2xl font-serif font-bold text-eco-dark mb-6">Envíanos un Mensaje</h3>

                            {status === "success" ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="bg-green-100 text-green-800 p-6 rounded-xl text-center"
                                >
                                    <h4 className="font-bold text-xl mb-2">¡Mensaje Enviado!</h4>
                                    <p>Nos pondremos en contacto contigo a la brevedad.</p>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">Nombre Completo</label>
                                        <input
                                            type="text" required
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-eco-dark focus:ring-0 outline-none transition-all bg-gray-50"
                                            placeholder="Juan Pérez"
                                            value={formData.name}
                                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">Correo Electrónico</label>
                                        <input
                                            type="email" required
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-eco-dark focus:ring-0 outline-none transition-all bg-gray-50"
                                            placeholder="juan@ejemplo.com"
                                            value={formData.email}
                                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">Mensaje</label>
                                        <textarea
                                            required rows={4}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-eco-dark focus:ring-0 outline-none transition-all bg-gray-50 resize-none"
                                            placeholder="¿En qué podemos ayudarte?"
                                            value={formData.message}
                                            onChange={e => setFormData({ ...formData, message: e.target.value })}
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="w-full py-4 bg-eco-dark text-white font-bold rounded-xl hover:bg-eco-light transition-colors shadow-lg"
                                    >
                                        Enviar Mensaje
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactPage;
