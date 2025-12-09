import type { Metadata } from "next";
import ContactPage from "@/components/ecolodge/ContactPage";

export const metadata: Metadata = {
    title: "Contacto | Oxapampa Ecolodge",
    description: "Ponte en contacto con nosotros para reservar tu estadía.",
};

export default function ContactRoute() {
    return (
        <main className="min-h-screen bg-eco-gray pt-10">
            <ContactPage />
        </main>
    );
}
