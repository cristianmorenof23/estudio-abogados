"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import { motion } from "framer-motion";

export default function Hero() {
  const slides = [
    {
      img: "/abogado_1.jpg",
      title: "Defensa legal con experiencia",
      text: "Más de 25 años brindando soluciones jurídicas con compromiso y profesionalismo.",
    },
    {
      img: "/abogado_2.jpg",
      title: "Compromiso y responsabilidad",
      text: "Acompañamos a cada cliente con dedicación y transparencia.",
    },
    {
      img: "/abogado_3.jpg",
      title: "Asesoramiento integral",
      text: "Soluciones legales eficientes en todas las ramas del derecho.",
    },
  ];

  return (
    <section className="w-full h-[90vh] relative">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        effect="fade"
        autoplay={{ delay: 4000 }}
        loop={true}
        pagination={{ clickable: true }}
        className="w-full h-full"
      >
        {slides.map((s, i) => (
          <SwiperSlide key={i}>
            {/* Imagen de fondo */}
            <div
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${s.img})` }}
            />

            {/* Overlay oscuro */}
            <div className="absolute inset-0 bg-black/50"></div>

            {/* Textos */}
            <div className="absolute inset-0 flex items-center justify-center text-center px-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-white max-w-3xl bg-black/20 backdrop-blur-sm p-10 rounded-xl shadow-2xl"
              >
                <h1 className="text-4xl md:text-6xl font-extrabold leading-tight drop-shadow-lg">
                  {s.title}
                </h1>
                <p className="mt-4 text-lg md:text-xl drop-shadow-lg">
                  {s.text}
                </p>
              </motion.div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
