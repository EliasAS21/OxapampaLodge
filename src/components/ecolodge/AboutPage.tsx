"use client";
import React from "react";
import { motion } from "framer-motion";
import { Leaf, Heart, Recycle } from "lucide-react";

const AboutPage = () => {
    return (
        <section className="pt-16 pb-32 px-6 md:px-12 bg-white">
            {/* Standard Standard Header (Aligned with Rooms) */}
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <h1 className="text-5xl md:text-6xl font-serif text-eco-dark font-bold mb-6">Nuestra Historia</h1>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                        Más que un hotel, somos guardianes de un legado natural en el corazón de Oxapampa.
                    </p>
                </div>
            </div>

            {/* Hero Image moved below title */}
            <div className="max-w-7xl mx-auto mb-24 rounded-3xl overflow-hidden shadow-2xl h-[400px] md:h-[500px] relative">
                <img
                    src="https://images.unsplash.com/photo-1542718610-a1d656d1884c?q=80&w=2070&auto=format&fit=crop"
                    alt="Vista del lodge"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20" />
            </div>

            {/* Story Section */}
            <div className="px-6 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div className="space-y-6">
                        <span className="text-eco-light font-bold uppercase tracking-widest text-sm">¿Quiénes somos?</span>
                        <h2 className="text-4xl md:text-5xl font-serif text-eco-dark font-bold leading-tight">
                            Tradición, naturaleza y hospitalidad familiar.
                        </h2>
                        <p className="text-gray-600 leading-relaxed text-lg">
                            Oxapampa Ecolodge nació del sueño de una familia local por compartir la belleza inigualable de la selva central con el mundo, sin alterar su esencia. Desde nuestros inicios, nos hemos comprometido a preservar el bosque nuboso que nos rodea.
                        </p>
                        <p className="text-gray-600 leading-relaxed text-lg">
                            Construido con materiales sostenibles de la zona y respetando la arquitectura austro-alemana típica, nuestro lodge es un refugio donde el lujo se encuentra con la sostenibilidad.
                        </p>
                    </div>
                    <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                        <img
                            src="https://images.unsplash.com/photo-1587595431973-160d0d94add1?q=80&w=2076&auto=format&fit=crop"
                            alt="Fundadores en el lodge"
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                    </div>
                </div>
            </div>

            {/* Values Section */}
            <div className="bg-eco-gray py-24 mt-24 px-6 rounded-3xl mx-4 md:mx-12">
                <div className="max-w-7xl mx-auto text-center mb-16">
                    <h2 className="text-4xl font-serif text-eco-dark font-bold">Nuestros Pilares</h2>
                </div>

                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
                    {[
                        { icon: Leaf, title: "Sostenibilidad", desc: "Utilizamos energía solar, reforestamos áreas y gestionamos responsablemente nuestros residuos." },
                        { icon: Heart, title: "Hospitalidad", desc: "Te recibimos como parte de nuestra familia, asegurando que cada detalle de tu estadía sea perfecto." },
                        { icon: Recycle, title: "Conexión", desc: "Fomentamos el turismo vivencial que respeta y valora la cultura local y la biodiversidad." }
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.2 }}
                            className="bg-white p-10 rounded-3xl shadow-md text-center"
                        >
                            <div className="w-16 h-16 bg-eco-light/20 text-eco-dark rounded-full flex items-center justify-center mx-auto mb-6">
                                <item.icon size={32} />
                            </div>
                            <h3 className="text-2xl font-serif font-bold text-eco-dark mb-4">{item.title}</h3>
                            <p className="text-gray-600">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>

        </section>
    );
};

export default AboutPage;
