"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="about-section mx-auto max-w-[1440px] px-6 pt-[240px] pb-[120px]"
    >
      {/* Заголовок */}
      <div className="about-header text-center">
        <h2 className="about-title text-[96px] font-bold leading-[90%] text-[#465A45]">
          UNO
        </h2>

        <h2 className="about-title text-[96px] font-bold leading-[90%] text-[#A7BB9D]">
          КЕЙТЕРИНГ
        </h2>

        <p className="about-subtitle mx-auto mt-8 max-w-[920px] text-[28px] font-light leading-[110%] tracking-[-0.07em] text-[#5E675B]">
          Где бы вы ни захотели провести событие — мы организуем
          кухню и обслуживание на вашей площадке
        </p>
      </div>

      {/* Контент */}
      <div className="about-wrapper mt-[120px] flex items-center justify-between gap-20">

        {/* Левый блок */}
        <motion.div
          initial={{ x: -120, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
          className="about-content max-w-[580px]"
        >
          <div className="text-[28px] leading-[110%] tracking-[-0.07em] text-[#4F5E4E]">

            <p>
              <span className="font-bold">
                Мы берём на себя:
              </span>

              <span className="font-medium">
                {" "}
                банкет, посуду и стекло,
                приборы, официантов, поваров и
                полное обслуживание мероприятия.
              </span>
            </p>

            <p className="mt-12">
              <span className="font-bold">
                Любая площадка:
              </span>

              <span className="font-medium">
                {" "}
                шатёр, загородная площадка,
                природа или дом.
              </span>
            </p>

          </div>
        </motion.div>

        {/* Фото */}
        <motion.div
          initial={{ x: 150, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: 0.2,
            ease: "easeOut",
          }}
        >
          <Image
            src="/images/catering-team.png"
            alt="UNO Catering"
            width={720}
            height={440}
            sizes="(max-width:768px) 100vw, 50vw"
            className="
              about-image
              rounded-[48px]
              transition-all
              duration-500
              hover:scale-105
            "
          />
        </motion.div>

      </div>
    </section>
  );
}