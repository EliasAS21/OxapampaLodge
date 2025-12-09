"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const SERVICES = [
    { id: 1, title: "Private Charter", desc: "Global reach, on your schedule." },
    { id: 2, title: "Aircraft Management", desc: "Turnkey solutions for owners." },
    { id: 3, title: "Sales & Acquisitions", desc: "Expert guidance in the market." },
    { id: 4, title: "Medical Repatriation", desc: "Critical care in the air." },
];

const Services = () => {
    const listRef = useRef(null);

    useEffect(() => {
        // Simple scroll trigger for the list
        gsap.fromTo(".service-item",
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: listRef.current,
                    start: "top 75%"
                }
            }
        );
    }, []);

    return (
        <section id="services" className="py-32 px-6 bg-[#0a0a0a] border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <h2 className="text-primary tracking-widest uppercase text-sm font-bold mb-4">Our Expertise</h2>
                    <h3 className="text-4xl text-white font-serif">What We Offer</h3>
                </div>

                <div ref={listRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10">
                    {SERVICES.map((s) => (
                        <div key={s.id} className="service-item bg-black p-10 group hover:bg-neutral-900 transition-colors duration-500 min-h-[300px] flex flex-col justify-between">
                            <span className="text-primary text-xl font-serif">0{s.id}</span>
                            <div>
                                <h4 className="text-2xl font-medium text-white mb-4 group-hover:translate-x-2 transition-transform">{s.title}</h4>
                                <p className="text-gray-500 text-sm">{s.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
