"use client";
import React from "react";
import { motion } from "framer-motion";
import { Leaf, Moon, Compass } from "lucide-react";

const features = [
    {
        icon: Leaf,
        title: "Naturaleza Pura",
        desc: "Rodeados de bosques y aire fresco para revitalizarte.",
    },
    {
        icon: Moon,
        title: "Comodidad & Descanso",
        desc: "Habitaciones acogedoras ideales para desconectarte.",
    },
    {
        icon: Compass,
        title: "Experiencias Únicas",
        desc: "Tours, caminatas, gastronomía y cultura local.",
    },
];

const Features = () => {
    return (
        <section className="py-24 px-6 md:px-12 bg-white">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
                {features.map((f, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.2, duration: 0.8 }}
                        className="flex flex-col items-center text-center p-8 rounded-2xl bg-eco-gray hover:shadow-xl transition-shadow cursor-pointer group"
                    >
                        <div className="w-16 h-16 bg-eco-dark/10 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            <f.icon className="text-eco-dark w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-serif font-bold text-eco-dark mb-4 group-hover:text-eco-light transition-colors">{f.title}</h3>
                        <p className="text-gray-600 leading-relaxed">{f.desc}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Features;
