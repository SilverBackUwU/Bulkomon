import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Bulkomon - Retro Nutrition Tracker",
    description: "A retro gamified nutrition tracker",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
