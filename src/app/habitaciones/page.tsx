import type { Metadata } from "next";
import AllRooms from "@/components/ecolodge/AllRooms";

export const metadata: Metadata = {
    title: "Habitaciones | Oxapampa Ecolodge",
    description: "Descubre nuestras cabañas y habitaciones rodeadas de naturaleza.",
};

export default function RoomsPage() {
    return (
        <main className="min-h-screen bg-eco-gray pt-10">
            <AllRooms />
        </main>
    );
}
