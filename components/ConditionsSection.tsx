"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const paragraphs = [
  {
    bold: "Мы принципиально",
    rest: " не закладываем сервисный сбор.",
  },
  {
    bold: "Аренда посуды и фуршетной линии",
    rest: " не оплачивается отдельно.",
  },
  {
    bold: "Дополнительное оборудование",
    rest: " (мобильная гриль-зона, бар и др.) согласуется индивидуально под формат и локацию события.",
  },
  {
    bold: "Личный куратор события — Сергей Тернов:",
    rest: " полностью сопровождает ваш банкет, контролируя подачу блюд, работу команды и уровень сервиса на площадке.",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.16, delayChildren: 0.1 } },
};

const paragraphVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: EASE },
  },
};

export default function ConditionsSection() {
  return (
    <section id="conditions" className="conditions-section mx-auto max-w-[1440px] px-6 md:px-[60px] py-[120px]">
      <h2 className="text-center text-[48px] md:text-[72px] xl:text-[96px] font-bold leading-[90%] tracking-[-0.07em] text-[#465A45] mb-10 md:mb-[40px]">
        УСЛОВИЯ
      </h2>

      <div className="conditions-wrapper flex flex-col md:flex-row items-center md:items-start justify-center gap-8 md:gap-[100px] xl:gap-[170px]">
        {/* Фото — на мобильном крупное, на всю ширину секции */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
          className="conditions-image group w-full max-w-[420px] md:max-w-none md:w-[300px] xl:w-[350px] shrink-0 overflow-hidden rounded-[32px] md:rounded-[48px] shadow-[0_20px_50px_rgba(70,90,69,0.18)]"
        >
          <Image
            src="/images/conditions-organizer.jpg"
            alt="Организатор Ternov Catering на площадке"
            width={960}
            height={1280}
            sizes="(max-width: 768px) 100vw, 350px"
            className="aspect-[3/4] h-auto w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </motion.div>

        {/* Текст — лёгкие для восприятия строки-факты */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="conditions-text w-full md:mt-[40px] max-w-[520px] text-[#465A45]"
        >
          {paragraphs.map((p, i) => (
            <motion.div
              key={i}
              variants={paragraphVariants}
              className="flex items-start gap-4 border-b border-[#465A45]/10 py-5 first:pt-0 last:border-b-0 md:border-none md:py-0 md:mb-8 md:last:mb-0"
            >
              <span className="mt-[6px] hidden md:block h-2 w-2 shrink-0 rounded-full bg-[#8FA989]" />
              <p className="text-[17px] md:text-[24px] leading-[145%] md:leading-[115%] tracking-[-0.01em] md:tracking-[-0.04em]">
                <span className="font-bold">{p.bold}</span>
                {p.rest}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
