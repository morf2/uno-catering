"use client";

import { motion } from "framer-motion";

const advantages = [
  "Мы заранее проводим бесплатную дегустацию выбранных блюд, чтобы вы точно понимали финальный вкус события.",
  "Фуршет включён в подарочный формат для пакетов PREMIUM и LUXE.",
  "Никаких скрытых доплат — все условия согласуются заранее.",
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export default function AdvantagesSection() {
  return (
    <section
      id="advantages"
      className="advantages-section mx-auto max-w-[1440px] px-6 py-[120px]"
    >
      <motion.h2
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="text-center text-[48px] md:text-[72px] xl:text-[96px] font-bold leading-[90%] tracking-[-0.07em] text-[#465A45]"
      >
        ПРЕИМУЩЕСТВА
      </motion.h2>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="advantages-grid mt-14 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10"
      >
        {advantages.map((text, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ y: -10, scale: 1.02 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="
              flex flex-col items-center
              min-h-[220px] md:min-h-[260px]
              justify-center
              rounded-[40px]
              bg-[#85A182]/10
              border border-[#85A182]/20
              px-8 py-10 md:py-12
              text-center
              shadow-[0_10px_30px_rgba(70,90,69,0.06)]
              transition-shadow duration-500
              hover:shadow-[0_25px_55px_rgba(70,90,69,0.16)]
              hover:bg-[#85A182]/15
            "
          >
            <span
              className="
                mx-auto mb-6 flex h-[56px] w-[56px] items-center justify-center
                rounded-full bg-gradient-to-br from-[#9AB597] to-[#6E8D6B] text-[24px] font-bold text-white
                shadow-[0_10px_20px_rgba(70,90,69,0.25)]
              "
            >
              {index + 1}
            </span>
            <p className="text-[18px] md:text-[20px] leading-[135%] text-[#465A45]">
              {text}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
