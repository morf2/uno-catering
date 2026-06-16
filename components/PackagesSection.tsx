"use client";

import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

export default function PackagesSection() {
  return (
    <section id="packages" className="mx-auto max-w-[1440px] px-6 py-[120px]">
      <div className="text-center">
        <h2 className="text-[96px] font-bold leading-[90%] tracking-[-0.07em] text-[#465A45]">
          ДОСТУПНЫЕ
        </h2>

        <h2 className="text-[96px] font-bold leading-[90%] tracking-[-0.07em] text-[#A7BB9D]">
          ПАКЕТЫ
        </h2>

        <p className="mt-6 text-[28px] font-medium text-[#5E675B]">
          Пакеты на все случаи жизни
        </p>
      </div>

      {/* Десктопная сетка (видна только на xl) */}
      <div className="mt-20 hidden xl:grid grid-cols-2 gap-8 justify-items-center">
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

        {/* Блок преимуществ (десктоп) */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          whileHover={{ y: -6, scale: 1.02 }}
          className="
            w-full max-w-[560px] min-h-[500px]
            rounded-[50px]
            bg-[#85A182]/75
            backdrop-blur-md
            border border-white/10
            p-6 md:p-8 lg:p-12
          "
        >
          <h3
            className="
              text-[28px]
              sm:text-[34px]
              md:text-[42px]
              lg:text-[48px]
              font-bold
              leading-[0.9]
              text-white
            "
          >
            ПРЕИМУЩЕ
            <br />
            СТВА
          </h3>
          <div className="mt-8 space-y-6 text-[18px] lg:text-[22px] leading-[110%] text-white">
            <p><span className="font-bold">Бесплатная</span> дегустация выбранных блюд</p>
            <p><span className="font-bold">Фуршет в подарок</span> к пакетам LUXE и PREMIUM</p>
            <p><span className="font-bold">Все прозрачно</span> — дополнительных расходов не будет</p>
          </div>
        </motion.div>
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

          {/* Блок преимуществ в слайдере */}
          <SwiperSlide>
            <motion.div
              className="
                w-full
                max-w-[100%]
                min-h-[420px]
                rounded-[50px]
                bg-[#85A182]/75
                backdrop-blur-md
                border border-white/10
                p-6 md:p-8 lg:p-12
              "
            >
              <h3
                className="
                  text-[28px]
                  sm:text-[34px]
                  md:text-[42px]
                  lg:text-[48px]
                  font-bold
                  leading-[0.9]
                  text-white
                "
              >
                ПРЕИМУЩЕ
                <br />
                СТВА
              </h3>

              <div
                className="
                  mt-8
                  space-y-6
                  text-[18px]
                  sm:text-[22px]
                  leading-[110%]
                  text-white
                "
              >
                <p>
                  <span className="font-bold">Бесплатная</span>
                  {" "}
                  дегустация выбранных блюд
                </p>

                <p>
                  <span className="font-bold">Фуршет в подарок</span>
                  {" "}
                  к пакетам LUXE и PREMIUM
                </p>

                <p>
                  <span className="font-bold">Все прозрачно</span>
                  {" "}
                  — дополнительных расходов не будет
                </p>
              </div>
            </motion.div>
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
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -12, scale: 1.04 }}
      whileTap={{ scale: 0.98 }}
      className="
        w-full
        max-w-[560px]
        min-h-[500px]

        relative
        overflow-hidden

        rounded-[50px]

        bg-[#85A182]/75
        backdrop-blur-md

        border border-white/10

        px-7
        pt-7
        pb-[80px]
      "
    >
      {/* Заголовок и цена */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
        <h3
          className={`
            text-[42px] sm:text-[72px]
            font-bold tracking-[-0.07em] leading-none
            ${darkTitle ? "text-[#465A45]" : "text-white"}
          `}
        >
          {title}
        </h3>

        <span
          className={`
            text-[38px] sm:text-[58px]
            font-bold tracking-[-0.07em]
            ${darkPrice ? "text-[#465A45]" : "text-white"}
          `}
        >
          {price}
        </span>
      </div>

      {/* Контент */}
      <div className="mt-4 text-center">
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
          bottom-6 sm:bottom-8
          -translate-x-1/2
          w-[200px] sm:w-[240px]
          h-[48px] sm:h-[58px]
          rounded-full
          border-[3px] border-white
          text-[14px] sm:text-[18px] font-bold text-white
          transition-all duration-300
          hover:bg-white hover:text-[#465A45]
        "
      >
        ВЫБРАТЬ ПАКЕТ
      </button>
    </motion.div>
  );
}