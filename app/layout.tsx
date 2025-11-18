import "./globals.css";
import Footer from "@/components/footer/Footer";
import Navbar from "@/components/navbar/NavBar";
import { ReactNode } from "react";


export const metadata = {
  title: "Estudio Jurídico",
  description: "Defensa legal con experiencia y trayectoria.",
};


export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Navbar />
        <main >{children}</main>
        <Footer />
      </body>
    </html>
  );
}
