"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
    const containerRef = useRef(null);
    const textRef = useRef(null);
    const subTextRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline();

        // Text Reveal Animation
        tl.fromTo(
            textRef.current,
            { y: 100, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.5, ease: "power4.out", delay: 0.5 }
        ).fromTo(
            subTextRef.current,
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" },
            "-=1"
        );

        // Parallax Background
        gsap.to(".hero-bg", {
            yPercent: 50,
            ease: "none",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "bottom top",
                scrub: true,
            },
        });
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative h-screen w-full flex items-center justify-center overflow-hidden"
        >
            {/* Background - Simulating the dark/video aesthetic */}
            <div className="hero-bg absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-900 via-black to-black">
                <div className="absolute inset-0 bg-black/40 z-10"></div>
                {/* Placeholder for Video */}
                {/* <video autoPlay muted loop playsInline className="w-full h-full object-cover opacity-60">
            <source src="/path-to-video.mp4" type="video/mp4" />
        </video> */}
                {/* Using a high-quality abstract noise/grain overlay if possible, or just this gradient */}
            </div>

            <div className="relative z-20 text-center max-w-4xl px-6">
                <h1
                    ref={textRef}
                    className="text-5xl md:text-7xl lg:text-9xl font-bold tracking-tighter text-white mb-6 mix-blend-difference"
                >
                    FLY BEYOND
                    <br />
                    <span className="text-primary italic font-serif">Expectations</span>
                </h1>
                <p
                    ref={subTextRef}
                    className="text-lg md:text-xl text-gray-300 tracking-widest uppercase max-w-2xl mx-auto"
                >
                    Redefining Private Aviation with Unparalleled Luxury
                </p>
            </div>

            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/50">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 5v14M19 12l-7 7-7-7" />
                </svg>
            </div>
        </section>
    );
};

export default Hero;
