"use client";

import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="mt-20 bg-linear-to-b from-[#0C1B33] to-[#051122] text-white pt-16 pb-10">
      <div className="max-w-5xl mx-auto px-6 text-center">

        {/* TÍTULO */}
        <h2 className="text-3xl font-bold tracking-wide mb-6">
          Burlando - Skrbec & Asociados
        </h2>

        {/* SUBTÍTULO */}
        <p className="text-[#CBA135] font-semibold text-lg mb-6 tracking-wider">
          DETALLES DE CONTACTO
        </p>

        <div className="w-full h-px bg-white/10 mb-10"></div>

        {/* CONTACTO */}
        <div className="flex flex-col gap-6 text-lg">

          {/* Teléfono */}
          <div className="flex flex-col items-center gap-2">
            <FaPhoneAlt className="text-[#CBA135] text-xl" />
            <p>
              +54 11 43229839 &nbsp;/&nbsp; +54 11 43286070
            </p>
          </div>

          {/* Email */}
          <div className="flex flex-col items-center gap-2">
            <FaEnvelope className="text-[#CBA135] text-xl" />
            <p className="select-all">
              estudio@burlando-skrbec.com.ar
            </p>
          </div>

          {/* Dirección */}
          <div className="flex flex-col items-center gap-2">
            <FaMapMarkerAlt className="text-[#CBA135] text-xl" />
            <p>
              Av. Córdoba 966 3F, CABA
            </p>
          </div>

        </div>

        <div className="w-full h-px bg-white/10 my-10"></div>

        {/* Desarrollador */}
        <p className="text-sm text-gray-300">
          Sitio web desarrollado por{" "}
          <span className="text-[#CBA135] font-semibold">Cristian Moreno</span>
        </p>

      </div>
    </footer>
  );
}
