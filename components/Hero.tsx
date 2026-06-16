"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="hero-section min-h-screen pt-[220px]">
      <div className="hero-wrapper mx-auto flex max-w-[1440px] items-start justify-between px-8">

        {/* Левая колонка */}
        <div className="hero-content max-w-[650px]">
          <h1 className="hero-title leading-[0.95]">
            <span className="block text-[96px] font-bold text-[#465A45]">
              ЛУЧШИЙ
            </span>
            <span className="block text-[96px] font-bold text-[#465A45]">
              КЕЙТЕРИНГ
            </span>
            <span className="block text-[96px] font-bold text-[#AFC0A3]">
              В КРАЕ
            </span>
          </h1>

          <p className="hero-subtitle mt-8 text-[24px] font-normal text-[#5F6D5A]">
            Ресторан там, где вы
          </p>

          <button
            className="hero-button
              mt-12
              h-[76px]
              w-[240px]
              rounded-full
              border-[3px]
              border-[#8FA989]
              text-[22px]
              font-bold
              text-[#8FA989]
              transition-all
              hover:scale-105"
          >
            РАССЧИТАТЬ
            <br />
            СТОИМОСТЬ
          </button>
        </div>

        {/* Правая колонка */}
        <div className="hero-images relative h-[620px] w-[700px]">
          <motion.div
            initial={{ x: 250, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="absolute top-0 left-0 cursor-pointer"
          >
            <Image
              src="/images/hero-1.png"
              alt="Закуска"
              width={320}
              height={180}
              style={{ width: "auto", height: "auto" }}
              className="rounded-[40px] transition hover:scale-105"
            />
          </motion.div>

          <motion.div
            initial={{ x: 250, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="absolute top-[90px] left-[180px] cursor-pointer"
          >
            <Image
              src="/images/hero-2.png"
              alt="Закуска"
              width={320}
              height={180}
              style={{ width: "auto", height: "auto" }}
              className="rounded-[40px] transition hover:scale-105"
            />
          </motion.div>

          <motion.div
            initial={{ x: 250, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="absolute top-[250px] left-0 cursor-pointer"
          >
            <Image
              src="/images/hero-3.png"
              alt="Закуска"
              width={320}
              height={180}
              style={{ width: "auto", height: "auto" }}
              className="rounded-[40px] transition hover:scale-105"
            />
          </motion.div>

          <motion.div
            initial={{ x: 250, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="absolute top-[340px] left-[180px] cursor-pointer"
          >
            <Image
              src="/images/hero-4.png"
              alt="Закуска"
              width={320}
              height={180}
              style={{ width: "auto", height: "auto" }}
              className="rounded-[40px] transition hover:scale-105"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}