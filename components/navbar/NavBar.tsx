"use client";

import Link from "next/link";
import { useState } from "react";
import { FaBalanceScale, FaBars, FaTimes } from "react-icons/fa";

export default function NavBar() {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Inicio", href: "/" },
    { label: "Áreas", href: "/areas" },
    { label: "Socios", href: "/socios" },
    { label: "Contacto", href: "/contacto" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0C1B33] border-b border-[#CBA135] shadow-xl">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* LOGO */}
        <Link href="/" className="flex items-center gap-3">
          <FaBalanceScale className="text-[#CBA135]" size={32} />
          <span className="text-white font-bold text-2xl tracking-wide">
            Estudio Jurídico
          </span>
        </Link>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <li key={link.href} className="group">
              <Link
                href={link.href}
                className="relative text-white text-lg font-medium hover:text-[#CBA135] transition"
              >
                {link.label}

                {/* Subrayado animado */}
                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#CBA135] transition-all duration-300 group-hover:w-full" />
              </Link>
            </li>
          ))}
        </ul>

        {/* MOBILE BUTTON */}
        <button
          className="md:hidden flex items-center gap-2 text-white text-xl font-semibold"
          onClick={() => setOpen(true)}
        >
          <FaBars className="text-2xl" />
          <span>Menú</span>
        </button>
      </div>

      {/* MOBILE OVERLAY */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setOpen(false)}
      />

      {/* MOBILE SIDEBAR */}
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-[#0C1B33] shadow-xl transform transition-transform duration-300 border-l border-[#CBA135] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center px-6 py-4 border-b border-[#CBA135]">
          <span className="text-white text-xl font-semibold">Menú</span>
          <button onClick={() => setOpen(false)}>
            <FaTimes className="text-white text-3xl" />
          </button>
        </div>

        {/* MOBILE LINKS */}
        <ul className="flex flex-col px-6 py-6 gap-8">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-white text-lg font-medium hover:text-[#CBA135] transition"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
