import type { Metadata } from "next";
import AboutPage from "@/components/ecolodge/AboutPage";

export const metadata: Metadata = {
    title: "Nosotros | Oxapampa Ecolodge",
    description: "Conoce nuestra historia y compromiso con la naturaleza.",
};

export default function AboutRoute() {
    return (
        <main className="min-h-screen bg-eco-gray pt-10">
            <AboutPage />
        </main>
    );
}
