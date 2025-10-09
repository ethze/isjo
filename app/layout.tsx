import type { Metadata } from "next";
import "./globals.css";
import Cursor from "../components/ui/cursor/Cursor";
import LenisScrollProvider from "../utils/Lenis";



export const metadata: Metadata = {
    title: "2025 Ihsan Setiaji",
    description: "2025 Portofolio",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>
                <LenisScrollProvider />
                {/* <Cursor /> */}
                {children}
            </body>
        </html>
    );
}
