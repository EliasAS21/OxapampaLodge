import type { Metadata } from "next";
import AllServices from "@/components/ecolodge/AllServices";

export const metadata: Metadata = {
    title: "Servicios | Oxapampa Ecolodge",
    description: "Explora todos los servicios exclusivos que ofrecemos para tu confort.",
};

export default function ServicesPage() {
    return (
        <main className="min-h-screen bg-eco-gray pt-10">
            <AllServices />
        </main>
    );
}
