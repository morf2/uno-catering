"use client";

import Image from "next/image";
import { motion } from "framer-motion";

// TODO: замените на финальное название бренда, когда логотип будет готов —
// верстка и анимации ниже рассчитаны на две строки и не потребуют правок.
const BRAND_LINE_1 = "КЕЙТЕРИНГ";
const BRAND_LINE_2 = "СЕРГЕЯ ТЕРНОВА";

const paragraphs = [
  {
    bold: "Полная организация гастрономической части события",
    rest: " — от кухни и сервировки до команды поваров и официантов. Мы отвечаем за всё обслуживание.",
  },
  {
    bold: "Работаем на любой площадке:",
    rest: " шатры, загородные пространства, природа или частные дома.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.22,
      delayChildren: 0.1,
    },
  },
};

const lineVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function AboutSection() {
  return (
    <section
      id="about"
      className="about-section mx-auto max-w-[1440px] px-6 pt-[240px] pb-[120px]"
    >
      {/* Заголовок */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="about-header text-center"
      >
        <h2 className="about-title text-[96px] font-bold leading-[90%] text-[#465A45]">
          {BRAND_LINE_1}
        </h2>

        <h2 className="about-title text-[96px] font-bold leading-[90%] text-[#A7BB9D]">
          {BRAND_LINE_2}
        </h2>

        <p className="about-subtitle mx-auto mt-8 max-w-[920px] text-[28px] font-light leading-[110%] tracking-[-0.07em] text-[#5E675B]">
          Где бы вы ни захотели провести событие — мы превратим вашу площадку
          в полноценный ресторан с кухней и сервисом под ключ.
        </p>
      </motion.div>

      {/* Контент */}
      <div className="about-wrapper mt-16 md:mt-[120px] flex flex-col md:flex-row items-center justify-between gap-10 md:gap-20">
        {/* Левый блок */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="about-content order-2 md:order-1 w-full max-w-[580px] text-center md:text-left"
        >
          <div className="text-[19px] md:text-[28px] leading-[135%] md:leading-[110%] tracking-[-0.02em] md:tracking-[-0.07em] text-[#4F5E4E]">
            {paragraphs.map((p, i) => (
              <motion.p
                key={i}
                variants={lineVariants}
                className={i > 0 ? "mt-6 md:mt-12" : undefined}
              >
                <span className="font-bold">{p.bold}</span>
                <span className="font-medium">{p.rest}</span>
              </motion.p>
            ))}
          </div>
        </motion.div>

        {/* Фото — на мобильном главный визуальный акцент секции */}
        <motion.div
          initial={{ x: 0, y: 40, opacity: 0 }}
          whileInView={{ x: 0, y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="group order-1 md:order-2 w-full md:w-[420px] lg:w-[500px] xl:w-[600px]"
        >
          <div className="overflow-hidden rounded-[32px] md:rounded-[48px] shadow-[0_20px_50px_rgba(70,90,69,0.18)] transition-shadow duration-500 group-hover:shadow-[0_30px_70px_rgba(70,90,69,0.28)]">
            <Image
              src="/images/catering-team.png"
              alt="UNO Catering"
              width={800}
              height={500}
              sizes="(max-width:768px) 100vw, 50vw"
              className="about-image w-full h-auto transition-transform duration-500 ease-out group-hover:scale-[1.06]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
