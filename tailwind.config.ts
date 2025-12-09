import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                // Ecolodge Palette
                eco: {
                    dark: "#2E5939",   // Verde selva oscuro
                    light: "#A7C957",  // Verde claro natural
                    wood: "#D9B382",   // Arena/madera
                    gray: "#F5F5F5",   // Gris suave
                    text: "#111111",   // Negro suave
                },
                background: "#F5F5F5", // Light mode default
                foreground: "#111111",
            },
            fontFamily: {
                sans: ["var(--font-inter)", "sans-serif"],
                serif: ["var(--font-playfair)", "serif"],
            },
            animation: {
                "float": "float 6s ease-in-out infinite",
            },
            keyframes: {
                float: {
                    "0%, 100%": { transform: "translateY(0)" },
                    "50%": { transform: "translateY(-10px)" },
                }
            }
        },
    },
    plugins: [],
};
export default config;
