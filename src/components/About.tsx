"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const About = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const el = sectionRef.current;

        gsap.fromTo(
            ".about-text",
            { y: 100, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                stagger: 0.2,
                scrollTrigger: {
                    trigger: el,
                    start: "top 80%",
                },
            }
        );
    }, []);

    return (
        <section ref={sectionRef} id="about" className="py-32 px-6 md:px-20 bg-black text-white relative z-10">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
                <div className="about-text">
                    <h2 className="text-sm font-bold tracking-[0.3em] text-primary mb-6 uppercase">About Us</h2>
                    <h3 className="text-4xl md:text-5xl font-serif leading-tight mb-8">
                        We craft journeys <br /> as unique as you are.
                    </h3>
                    <p className="text-gray-400 text-lg leading-relaxed mb-8">
                        At Kimi Aviation, we believe that the journey should be as memorable as the destination.
                        With a fleet of state-of-the-art aircraft and a team dedicated to perfection,
                        we offer a seamless, personalized travel experience that transcends the ordinary.
                    </p>
                    <button className="border-b border-white pb-1 hover:text-primary hover:border-primary transition-colors uppercase tracking-widest text-sm">
                        Discover Our Story
                    </button>
                </div>

                <div className="relative h-[600px] w-full overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 about-text">
                    {/* Placeholder Image Div */}
                    <div className="absolute inset-0 bg-neutral-900 border border-neutral-800 flex items-center justify-center">
                        <span className="text-neutral-700 uppercase tracking-widest">About Image Plugin</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
