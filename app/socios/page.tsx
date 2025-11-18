"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaEnvelope } from "react-icons/fa";

export default function SociosPage() {
  const socios = [
    {
      nombre: "Dr. Ignacio Burlando",
      email: "ignacioburlando@burlando-skrbec.com.ar",
      imagen: "/ignacioburlando.jpg",
    },
    {
      nombre: "Dr. Ernesto L. Skrbec",
      email: "ernestoskrbec@burlando-skrbec.com.ar",
      imagen: "/ernestoskrbec.jpg",
    },
    {
      nombre: "Dr. Federico Skrbec",
      email: "socio3@burlando-skrbec.com.ar",
      imagen: "/federicoskrbec.jpg",
    },
  ];

  return (
    <section className="pt-28 pb-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">

        {/* TÍTULO */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-[#0C1B33]">Nuestros Socios</h1>
          <div className="w-24 h-1 bg-[#CBA135] mx-auto mt-4 rounded"></div>
        </div>

        {/* TEXTO INSTITUCIONAL */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-gray-700 leading-relaxed mb-16 space-y-6"
        >
          <p>
            Sus Socios cuentan con una notable experiencia y capacitación con miras a un adecuado
            tratamiento de las problemáticas relaciones jurídicas y económicas emanadas de la
            compleja actualidad de los negocios y sistemas productivos.
          </p>

          <p>
            El Estudio comenzó su actividad en los años 90 y es conocido por su denominación actual
            a partir de 2001. Sus Socios, los Doctores Ignacio Burlando y Ernesto Leopoldo Skrbec,
            han buscado desde su creación la permanente calidad de sus servicios, poniendo particular
            énfasis en la idoneidad, celeridad y en la atención personalizada de las necesidades de sus clientes.
          </p>

          <p>
            Los profesionales del Estudio no solo han realizado cursos de postgrado en diferentes áreas
            del Derecho, sino que también conformaron Institutos en Universidades Nacionales y Colegios
            de Abogados, desempeñándose también como docentes e investigadores. Asisten permanentemente
            a congresos y seminarios de actualización, tanto en el país como en el exterior.
          </p>
        </motion.div>

        {/* GRID DE SOCIOS */}
        <div className="grid md:grid-cols-3 gap-12">
          {socios.map((socio, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-white shadow-lg rounded-xl border border-gray-200 pb-6"
            >
              {/* FOTO */}
              <div className="relative w-full h-80 border-b-4 border-[#0C1B33]">
                <Image
                  src={socio.imagen}
                  alt={socio.nombre}
                  fill
                  className="object-cover rounded-t-xl"
                />
              </div>

              {/* INFO */}
              <div className="text-center px-6 pt-6 space-y-3">
                <h3 className="text-xl font-bold text-[#0C1B33]">
                  {socio.nombre}
                </h3>

                <a
                  href={`mailto:${socio.email}`}
                  className="flex items-center gap-2 justify-center text-gray-700 hover:text-[#CBA135] transition"
                >
                  <FaEnvelope size={18} />
                  <span className="italic">{socio.email}</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
