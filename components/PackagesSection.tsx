"use client";

import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

export default function PackagesSection() {
  return (
    <section id="packages" className="mx-auto max-w-[1440px] px-6 py-[120px]">
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="text-center"
      >
        <h2 className="text-[48px] md:text-[72px] xl:text-[96px] font-bold leading-[90%] tracking-[-0.07em] text-[#465A45]">
          ДОСТУПНЫЕ
        </h2>

        <h2 className="text-[48px] md:text-[72px] xl:text-[96px] font-bold leading-[90%] tracking-[-0.07em] text-[#A7BB9D]">
          ПАКЕТЫ
        </h2>

        <p className="mt-6 text-[18px] md:text-[24px] xl:text-[28px] font-medium text-[#5E675B]">
          Пакеты на все случаи жизни
        </p>
      </motion.div>

      {/* Десктопная сетка (видна только на xl) */}
      <div className="mt-20 hidden xl:grid grid-cols-3 gap-10 justify-items-center">
        <PackageCard
          title="STANDART"
          price="5500р"
          darkPrice
          items={[
            "Фуршет   Основное блюдо   Салат",
            "7 видов холодных закусок",
            "Горячее блюдо на общий стол",
          ]}
        />

        <PackageCard
          title="PREMIUM"
          price="7500р"
          darkTitle
          items={[
            "Фуршет   Основное блюдо   Салат",
            "7 видов холодных закусок",
            "Горячее блюдо на общий стол",
            "Гриль на общий стол",
            "Десерт",
            "Рыба и мясо",
          ]}
        />

        <PackageCard
          title="LUXE"
          price="6500р"
          darkPrice
          items={[
            "Основное блюдо",
            "7 видов холодных закусок",
            "Горячее блюдо на общий стол",
            "Гриль на общий стол",
            "Десерт",
          ]}
        />
      </div>

      {/* Слайдер для планшетов и мобильных (виден только до xl) */}
      <div className="mt-12 xl:hidden">
        <Swiper
          className="packages-swiper"
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          loop={true}
          speed={800}
          spaceBetween={24}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            1200: {
              slidesPerView: 2,
            },
          }}
        >
          <SwiperSlide>
            <PackageCard
              title="STANDART"
              price="5500р"
              darkPrice
              items={[
                "Фуршет Основное блюдо Салат",
                "7 видов холодных закусок",
                "Горячее блюдо на общий стол",
              ]}
            />
          </SwiperSlide>

          <SwiperSlide>
            <PackageCard
              title="PREMIUM"
              price="7500р"
              darkTitle
              items={[
                "Фуршет Основное блюдо Салат",
                "7 видов холодных закусок",
                "Горячее блюдо на общий стол",
                "Гриль на общий стол",
                "Десерт",
                "Рыба и мясо",
              ]}
            />
          </SwiperSlide>

          <SwiperSlide>
            <PackageCard
              title="LUXE"
              price="6500р"
              darkPrice
              items={[
                "Основное блюдо",
                "7 видов холодных закусок",
                "Горячее блюдо на общий стол",
                "Гриль на общий стол",
                "Десерт",
              ]}
            />
          </SwiperSlide>
        </Swiper>
      </div>
    </section>
  );
}

type PackageCardProps = {
  title: string;
  price: string;
  items: string[];
  darkTitle?: boolean;
  darkPrice?: boolean;
};

function PackageCard({ title, price, items, darkTitle, darkPrice }: PackageCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -10, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="
        group
        w-full
        max-w-[560px]
        min-h-[520px]

        relative
        overflow-hidden

        rounded-[50px]

        bg-gradient-to-b from-[#8FAB8C]/80 to-[#6E8D6B]/80
        backdrop-blur-md

        border border-white/15

        shadow-[0_20px_45px_rgba(70,90,69,0.18)]
        transition-shadow duration-500
        hover:shadow-[0_40px_80px_rgba(70,90,69,0.32)]

        px-8
        pt-8
        pb-[96px]
      "
    >
      {/* Мягкий блик при наведении */}
      <div
        aria-hidden
        className="
          pointer-events-none absolute inset-0 -translate-x-full
          bg-gradient-to-r from-transparent via-white/15 to-transparent
          transition-transform duration-[1100ms] ease-out
          group-hover:translate-x-full
        "
      />

      {/* Заголовок и цена */}
      <div className="relative flex flex-col sm:flex-row sm:justify-between sm:items-start xl:flex-col xl:items-center gap-2 xl:gap-1 xl:text-center">
        <h3
          className={`
            text-[42px] sm:text-[72px] xl:text-[52px]
            font-bold tracking-[-0.07em] leading-none
            ${darkTitle ? "text-[#465A45]" : "text-white"}
          `}
        >
          {title}
        </h3>

        <span
          className={`
            text-[38px] sm:text-[58px] xl:text-[36px]
            font-bold tracking-[-0.07em]
            ${darkPrice ? "text-[#465A45]" : "text-white"}
          `}
        >
          {price}
        </span>
      </div>

      {/* Разделитель */}
      <div className="relative mx-auto mt-6 h-px w-full max-w-[220px] bg-white/20" />

      {/* Контент */}
      <div className="relative mt-6 text-center">
        {items.map((item, index) => (
          <p
            key={index}
            className={`
              mb-3 sm:mb-4
              text-[18px] sm:text-[22px]
              leading-[110%]
              ${item.includes("Гриль") || item.includes("Десерт") || item.includes("Рыба")
                ? "font-bold text-[#465A45]"
                : "font-medium text-white"
              }
            `}
          >
            {item}
          </p>
        ))}
      </div>

      {/* Кнопка */}
      <button
        className="
          absolute
          left-1/2
          bottom-7 sm:bottom-9
          -translate-x-1/2
          w-[200px] sm:w-[240px]
          h-[48px] sm:h-[58px]
          rounded-full
          border-[3px] border-white
          text-[14px] sm:text-[18px] font-bold text-white
          transition-all duration-300
          hover:scale-105 hover:bg-white hover:text-[#465A45]
          active:scale-95
        "
      >
        ВЫБРАТЬ ПАКЕТ
      </button>
    </motion.div>
  );
}