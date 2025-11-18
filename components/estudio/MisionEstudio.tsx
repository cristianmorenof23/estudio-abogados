import { FaUsers, FaBalanceScale } from "react-icons/fa";

export default function MisionEstudio() {
  return (
    <section className="py-24 bg-[#F4F4F4]">
      <div className="max-w-6xl mx-auto px-6 space-y-24">

        {/* ---------- CARD 1: MISIÓN ---------- */}
        <div className="bg-[#0C1B33] text-white rounded-2xl shadow-xl p-12 relative overflow-hidden">
          
          {/* Icono */}
          <div className="flex justify-center mb-6">
            <FaBalanceScale size={60} className="text-[#CBA135]" />
          </div>

          {/* Título */}
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            MISIÓN
          </h2>

          {/* Separador dorado */}
          <div className="w-24 h-1 bg-[#CBA135] mx-auto mb-8 rounded"></div>

          {/* Texto */}
          <p className="text-lg leading-relaxed text-gray-200 text-center max-w-4xl mx-auto">
            Conformamos un equipo de experimentados profesionales del derecho, 
            respaldados por una intensa actividad académica y constante 
            capacitación nacional e internacional. Creemos que el asesoramiento 
            legal debe basarse en la comprensión y entendimiento de los negocios, 
            la confianza mutua y una visión creativa y eficiente que facilite 
            oportunidades, relaciones comerciales y resolución inmediata de 
            conflictos. Nuestro objetivo es anticipar escenarios futuros para 
            proteger los intereses de nuestros clientes y brindar una asistencia 
            jurídica completa, clara y estratégica.
          </p>
        </div>

        {/* ---------- CARD 2: ESTUDIO ---------- */}
        <div className="bg-[#0C1B33] text-white rounded-2xl shadow-xl p-12">

          {/* Icono */}
          <div className="flex justify-center mb-6">
            <FaUsers size={60} className="text-[#CBA135]" />
          </div>

          {/* Título */}
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            ESTUDIO
          </h2>

          {/* Separador dorado */}
          <div className="w-24 h-1 bg-[#CBA135] mx-auto mb-8 rounded"></div>

          {/* Texto */}
          <p className="text-lg leading-relaxed text-gray-200 text-center max-w-4xl mx-auto">
            Burlando – Skrbec & Asoc., fundado en 1997, nació con la vocación 
            de brindar asesoramiento jurídico personalizado y eficiente. 
            Nuestro equipo, compuesto por profesionales con amplia experiencia, 
            respalda cada caso mediante una estructura organizada y moderna, 
            adaptada a las necesidades actuales del mercado y a los desafíos 
            complejos del mundo legal contemporáneo. La calidad humana y el 
            compromiso profesional nos permiten ofrecer soluciones ágiles, 
            estratégicas y alineadas con los objetivos de cada cliente.
          </p>
        </div>

      </div>
    </section>
  );
}
