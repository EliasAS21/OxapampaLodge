"use client";
import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { EffectFade, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

const slides = [
    {
        image: "https://images.unsplash.com/photo-1542718610-a1d656d1884c?q=80&w=2070&auto=format&fit=crop", // Cabin/Rustico
        title: "Vive la magia de Oxapampa",
        subtitle: "Naturaleza, tranquilidad y hospitalidad en un solo lugar.",
    },
    {
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2070&auto=format&fit=crop", // Nature/Forest
        title: "Desconecta para Reconectar",
        subtitle: "El bosque nuboso te espera con los brazos abiertos.",
    },
    {
        image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=80&w=2070&auto=format&fit=crop", // Lake/Serene
        title: "Momentos Inolvidables",
        subtitle: "Experiencias únicas en el corazón de la selva central.",
    }
];

const HeroSwiper = () => {
    // Refs for custom navigation
    const swiperRef = useRef<SwiperType | null>(null);

    return (
        <section className="relative h-screen w-full group">
            <Swiper
                modules={[EffectFade, Navigation, Pagination]}
                effect="fade"
                onBeforeInit={(swiper) => {
                    swiperRef.current = swiper;
                }}
                loop={true}
                pagination={{ clickable: true }}
                className="h-full w-full hero-swiper"
            >
                {slides.map((slide, index) => (
                    <SwiperSlide key={index} className="relative">
                        {/* Background Image Layer */}
                        <div
                            className="absolute inset-0 bg-cover bg-center"
                            style={{ backgroundImage: `url(${slide.image})` }}
                        >
                            {/* Darker Overlay for better text contrast */}
                            <div className="absolute inset-0 bg-black/50" />
                        </div>

                        {/* Content Content - now with a subtle separation container */}
                        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 md:px-20">
                            <div className="bg-white/5 backdrop-blur-sm p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl max-w-4xl">
                                <motion.h1
                                    initial={{ y: 50, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    transition={{ duration: 1, delay: 0.5 }}
                                    className="text-5xl md:text-7xl lg:text-8xl font-serif text-white font-bold mb-6 drop-shadow-lg"
                                >
                                    {slide.title}
                                </motion.h1>
                                <motion.p
                                    initial={{ y: 30, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    transition={{ duration: 1, delay: 0.8 }}
                                    className="text-lg md:text-2xl text-white/90 font-light max-w-2xl mx-auto mb-10 drop-shadow-md"
                                >
                                    {slide.subtitle}
                                </motion.p>
                                <motion.div
                                    initial={{ scale: 0.9, opacity: 0 }}
                                    whileInView={{ scale: 1, opacity: 1 }}
                                    transition={{ duration: 0.5, delay: 1 }}
                                    className="flex flex-col sm:flex-row justify-center gap-4"
                                >
                                    <Link href="/contacto">
                                        <button className="relative px-10 py-4 bg-eco-dark text-white rounded-full font-bold text-lg overflow-hidden group/btn hover:shadow-[0_0_20px_rgba(46,89,57,0.6)] transition-all duration-300 transform hover:scale-105">
                                            <span className="relative z-10">Reservar Ahora</span>
                                            {/* Shine Effect */}
                                            <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-40 group-hover/btn:animate-shine" />
                                        </button>
                                    </Link>

                                    <Link href="/habitaciones">
                                        <button className="px-8 py-3 border border-white text-white rounded-full font-semibold hover:bg-white hover:text-eco-dark transition-colors text-lg backdrop-blur-md">
                                            Ver Habitaciones
                                        </button>
                                    </Link>
                                </motion.div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* Custom Friendly Navigation Arrows - Transparent default, bg on hover */}
            <button
                onClick={() => swiperRef.current?.slidePrev()}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-14 h-14 bg-transparent hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-all duration-300 group-hover:opacity-100 opacity-0 md:opacity-100 hover:scale-110"
                aria-label="Previous Slide"
            >
                <ChevronLeft size={32} strokeWidth={2.5} />
            </button>

            <button
                onClick={() => swiperRef.current?.slideNext()}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-14 h-14 bg-transparent hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-all duration-300 group-hover:opacity-100 opacity-0 md:opacity-100 hover:scale-110"
                aria-label="Next Slide"
            >
                <ChevronRight size={32} strokeWidth={2.5} />
            </button>

        </section>
    );
};

export default HeroSwiper;
