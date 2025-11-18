"use client";

import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from "react-icons/fa";

export default function ContactoPage() {
  return (
    <section className="pt-28 pb-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* TÍTULO */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-[#0C1B33]">Contacto</h1>
          <div className="w-24 h-1 bg-[#CBA135] mx-auto mt-4 rounded"></div>
        </div>

        {/* GRID PRINCIPAL */}
        <div className="grid lg:grid-cols-3 gap-14 mb-20">

          {/* INFORMACIÓN */}
          <div className="space-y-10">

            {/* UBICACIÓN */}
            <div className="bg-white shadow-md p-6 rounded-xl border-l-4 border-[#CBA135]">
              <h2 className="text-2xl font-bold text-[#0C1B33] mb-4">Ubicación</h2>

              <div className="flex items-start gap-4 text-gray-700">
                <FaMapMarkerAlt className="text-[#CBA135] mt-1" size={22} />
                <p>Avenida Córdoba 966 3F, CABA, Argentina</p>
              </div>
            </div>

            {/* TELÉFONOS */}
            <div className="bg-white shadow-md p-6 rounded-xl border-l-4 border-[#CBA135]">
              <h2 className="text-2xl font-bold text-[#0C1B33] mb-4">Teléfonos</h2>

              <div className="flex items-start gap-4 text-gray-700">
                <FaPhoneAlt className="text-[#CBA135] mt-1" size={20} />
                <div>
                  <p>+54 11 4322-9839</p>
                  <p>+54 11 4328-6070</p>
                </div>
              </div>
            </div>

            {/* EMAIL */}
            <div className="bg-white shadow-md p-6 rounded-xl border-l-4 border-[#CBA135]">
              <h2 className="text-2xl font-bold text-[#0C1B33] mb-4">Email</h2>

              <div className="flex items-start gap-4 text-gray-700">
                <FaEnvelope className="text-[#CBA135] mt-1" size={20} />
                <p>estudio@burlando-skrbec.com.ar</p>
              </div>
            </div>

            {/* HORARIOS */}
            <div className="bg-white shadow-md p-6 rounded-xl border-l-4 border-[#CBA135]">
              <h2 className="text-2xl font-bold text-[#0C1B33] mb-5">Horario Laboral</h2>

              <div className="flex items-start gap-4">
                <FaClock className="text-[#CBA135] mt-1" size={20} />
                <div className="text-gray-700 space-y-1">
                  <p>Lunes – Viernes: <span className="font-semibold">09:00 a 18:00</span></p>
                </div>
              </div>
            </div>

          </div>

          {/* GOOGLE MAPS */}
          <div className="lg:col-span-2 h-[450px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3289.657916447848!2d-58.386019!3d-34.589025!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bccaa42b57616b%3A0xaec75c7adf3a1a55!2sAv.%20C%C3%B3rdoba%20966%2C%20C1054AAD%20CABA!5e0!3m2!1ses!2sar!4v1700000000000!5m2!1ses!2sar"
              width="100%"
              height="100%"
              className="rounded-xl shadow-lg border"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

        </div>

        {/* FORMULARIO */}
        <div className="bg-white shadow-xl p-10 rounded-2xl border-t-4 border-[#CBA135] max-w-5xl mx-auto">
          
          <h2 className="text-3xl font-bold text-center text-[#0C1B33] mb-10">
            Formulario de Contacto
          </h2>

          <form className="space-y-6">

            {/* FILA SUPERIOR */}
            <div className="grid md:grid-cols-3 gap-6">
              <input
                type="text"
                placeholder="Nombre y Apellido"
                className="p-4 border rounded-lg focus:ring-2 focus:ring-[#CBA135] outline-none"
              />
              <input
                type="email"
                placeholder="Email"
                className="p-4 border rounded-lg focus:ring-2 focus:ring-[#CBA135] outline-none"
              />
              <input
                type="text"
                placeholder="Asunto"
                className="p-4 border rounded-lg focus:ring-2 focus:ring-[#CBA135] outline-none"
              />
            </div>

            {/* MENSAJE */}
            <textarea
              placeholder="Mensaje"
              rows={6}
              className="w-full p-4 border rounded-lg focus:ring-2 focus:ring-[#CBA135] outline-none"
            ></textarea>

            {/* BOTÓN */}
            <div className="text-center">
              <button
                type="submit"
                className="bg-[#CBA135] text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-[#b8902d] transition shadow-md hover:cursor-pointer"
              >
                ENVIAR
              </button>
            </div>

          </form>
        </div>

      </div>
    </section>
  );
}
