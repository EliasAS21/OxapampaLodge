import React from "react";
import GalleryGrid from "@/components/ecolodge/GalleryGrid";

export const metadata = {
    title: "Galería | Oxapampa Ecolodge",
    description: "Descubre la belleza de nuestro ecolodge y sus alrededores a través de nuestra galería de fotos.",
};

export default function GalleryPage() {
    return (
        <main className="min-h-screen bg-eco-gray pt-10">
            <GalleryGrid />
        </main>
    );
}
