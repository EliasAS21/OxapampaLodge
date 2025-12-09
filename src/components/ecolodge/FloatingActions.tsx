"use client";
import React from "react";
import { MessageCircle } from "lucide-react";

const FloatingActions = () => {
    return (
        <>
            {/* WhatsApp Button Only */}
            <a
                href="https://wa.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform flex items-center justify-center"
                aria-label="Chat on WhatsApp"
            >
                <MessageCircle size={28} />
            </a>
        </>
    );
};

export default FloatingActions;
