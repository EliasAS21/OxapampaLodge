"use client";
import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css/navigation";
import "swiper/css";
import "swiper/css/pagination";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
    {
        text: "Un lugar mágico en medio de la naturaleza. La atención fue impecable y las cabañas son un sueño.",
        name: "María Fernández",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
    },
    {
        text: "Perfecto para descansar, excelente atención. Definitivamente volveremos el próximo año.",
        name: "Juan Carlos Perez",
        image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=200&auto=format&fit=crop",
    },
    {
        text: "La mejor experiencia en Oxapampa. Comida deliciosa y paisajes increíbles.",
        name: "Andrea S.",
        image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop",
    }
];

const Testimonials = () => {
    const swiperRef = useRef<SwiperType | null>(null);

    return (
        <section className="py-24 bg-white relative group">
            <div className="max-w-4xl mx-auto px-6 text-center">
                <h2 className="text-4xl font-serif text-eco-dark mb-16 font-bold">Lo que dicen nuestros huéspedes</h2>

                <div className="relative">
                    <Swiper
                        modules={[Navigation, Pagination]}
                        onBeforeInit={(swiper) => {
                            swiperRef.current = swiper;
                        }}
                        pagination={{ clickable: true }}
                        loop={true}
                        className="pb-12 testimonials-swiper"
                    >
                        {testimonials.map((t, i) => (
                            <SwiperSlide key={i}>
                                <div className="bg-eco-gray p-10 md:p-14 rounded-3xl mx-4 md:mx-10 shadow-sm relative flex flex-col items-center">
                                    {/* Profile Picture */}
                                    <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-md mb-6">
                                        <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                                    </div>

                                    <div className="flex justify-center gap-1 mb-6 text-yellow-500">
                                        {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={20} />)}
                                    </div>
                                    <p className="text-xl md:text-2xl text-gray-700 font-serif italic mb-8">"{t.text}"</p>
                                    <h4 className="font-bold text-eco-dark uppercase tracking-widest">{t.name}</h4>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    {/* Custom Friendly Navigation Arrows for Testimonials */}
                    <button
                        onClick={() => swiperRef.current?.slidePrev()}
                        className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-transparent hover:bg-eco-dark/10 text-eco-dark rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hidden md:flex"
                        aria-label="Previous Review"
                    >
                        <ChevronLeft size={32} strokeWidth={2.5} />
                    </button>

                    <button
                        onClick={() => swiperRef.current?.slideNext()}
                        className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-transparent hover:bg-eco-dark/10 text-eco-dark rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hidden md:flex"
                        aria-label="Next Review"
                    >
                        <ChevronRight size={32} strokeWidth={2.5} />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
