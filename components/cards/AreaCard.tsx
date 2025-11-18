"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import Image from "next/image";

export default function AreasFull() {
  const areas = [
    {
      title: "Litigios",
      image: "/litigio.jpg",
      extract:
        "Como parte de los servicios otorgados por el estudio, se encuentran la resolución de controversias complejas en asuntos civiles, comerciales, penales, laborales, defensa del consumidor, cuestiones contractuales y extracontractuales, daños y perjuicios, entre otros, en los que la dedicación personal y el conocimiento especializado resultan decisivos.",
      full: `
        Contamos con vasta experiencia judicial en materias como servicios directos, automotriz, gráfica,
        construcción, hotelería, metalmecánica, insumos médicos, náutica, navegación, consorcios,
        electrónica y comunicaciones, etc. 
        Nuestro equipo se ha capacitado en Universidades Internacionales y tiene reconocimiento mundial 
        en resolución pacífica de conflictos.
      `,
    },
    {
      title: "Derecho Comercial y de los Negocios",
      image: "/derecho_comercial.jpg",
      extract:
        "BS&A, posee una experiencia solvente en asesoramiento a clientes corporativos a nivel de pequeñas y medianas empresas. Ello permite un fluido asesoramiento legal en los diversos aspectos que hacen a la operatoria empresarial, sustentado en un trabajo dinámico, velocidad de respuesta y el rápido entendimiento de las cuestiones conflictivas de los negocios actuales.",
      full: `
        Participamos en procesos de contratación, transferencias, auditorías legales, negociaciones 
        empresariales y diseño de estructuras societarias. 
        Buscamos ofrecer soluciones sostenibles y adaptadas a cada negocio.
      `,
    },
    {
      title: "Derecho Laboral",
      image: "/areas/laboral.jpg",
      extract:
        "Nuestra práctica en el área del derecho laboral abarca el asesoramiento de empresas en todos los aspectos relativos a las relaciones individuales y colectivas de trabajo, con experiencia en negociación y confección de acuerdos colectivos, conflictos sindicales, reestructuración laboral.",
      full: `
        Representamos a empresas y trabajadores en conflictos laborales administrativos, prejudiciales 
        y judiciales. Amplia experiencia en acuerdos colectivos, negociaciones y reestructuración laboral.
      `,
    },
    {
      title: "Derecho Administrativo",
      image: "/derecho_administrativo.jpg",
      extract:
        "El área de Derecho Administrativo de BS&A asesora a sus clientes en contratos administrativos; procedimientos, reclamos y recursos administrativos; procesos contencioso–administrativo y arbitrajes; servicios públicos; regulación económica; y relaciones con los Estados Nacional, Provincial y Municipal.",
      full: `
        Asesoramos en asuntos de derecho constitucional y administrativo de alta complejidad, 
        tanto en negociaciones como en procesos judiciales.
      `,
    },
    {
      title: "Derecho Civil",
      image: "/derecho_civil.jpg",
      extract:
        "El estudio otorga asesoramiento individual respecto de cuestiones de índole civil, actuando en diversas áreas como la responsabilidad civil, demandas de daños y perjuicios, sucesiones, litigios civiles.",
      full: `
        Acompañamos a clientes en todas las etapas de sus procesos civiles, desde prevención, 
        negociación y acuerdos, hasta litigios judiciales.
      `,
    },
    {
      title: "Derecho Penal",
      image: "/penal.jpg",
      extract:
        "Prestamos defensa particular en todas sus posibles manifestaciones y etapas del proceso a empresas, funcionarios, particulares y profesionales, ejerciendo tanto la defensa de aquellos que se encontraren imputados en causas penales, como representando a quienes han sido víctimas de algún delito, contando con el aporte de todas las áreas practicas del estudio para brindar un asesoramiento integral",
      full: `
        Defensa de particulares y profesionales, asistencia en investigaciones penales, 
        representación a víctimas y asesoramiento preventivo.
      `,
    },
  ];

  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 space-y-24">
        {areas.map((area, i) => {
          const isOpen = open === i;

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-10 items-center"
            >
              {/* IMAGEN ALTERNADA */}
              <div className={`${i % 2 === 0 ? "" : "md:order-2"}`}>
                <Image
                  src={area.image}
                  alt={area.title}
                  width={900}
                  height={600}
                  className="rounded-xl shadow-lg object-cover"
                />
              </div>

              {/* TEXTO */}
              <div className="space-y-6">
                <h3 className="text-3xl font-bold text-[#0C1B33]">
                  {area.title}
                </h3>

                <p className="text-gray-700 leading-relaxed">{area.extract}</p>

                {/* BOTÓN VER MÁS / MENOS */}
                <button
                  className="flex items-center gap-2 text-[#8B1E1E] font-semibold"
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  {isOpen ? (
                    <>
                      Ver menos <FaChevronUp size={14} />
                    </>
                  ) : (
                    <>
                      Ver más <FaChevronDown size={14} />
                    </>
                  )}
                </button>

                {/* TEXTO COMPLETO */}
                {isOpen && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    transition={{ duration: 0.4 }}
                    className="text-gray-600 leading-relaxed border-t pt-4"
                  >
                    {area.full}
                  </motion.p>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
