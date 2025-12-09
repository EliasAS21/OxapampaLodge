"use client";
import { ReactLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useLayoutEffect } from "react";
import type { LenisRef } from "lenis/react";

function SmoothScroll({ children }: { children: React.ReactNode }) {
    const lenisRef = useRef<LenisRef>(null);
    const pathname = usePathname();

    // 1. Force scroll to top on route change (Navigation)
    useEffect(() => {
        lenisRef.current?.lenis?.scrollTo(0, { immediate: true });
    }, [pathname]);

    // 2. Force scroll to top on Page Load / Refresh
    useLayoutEffect(() => {
        // Disable browser's default scroll restoration
        if (typeof window !== "undefined" && window.history) {
            window.history.scrollRestoration = "manual";
            window.scrollTo(0, 0);
        }
    }, []);

    return (
        <ReactLenis
            ref={lenisRef}
            root
            options={{
                lerp: 0.1,
                duration: 1.5,
                smoothWheel: true,
                touchMultiplier: 2
            }}
        >
            {children}
        </ReactLenis>
    );
}

export default SmoothScroll;
