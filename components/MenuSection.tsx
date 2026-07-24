"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const EASE = [0.22, 1, 0.36, 1] as const;

const menuItems = [
  {
    title: "Фуршетные закуски",
    image: "/images/menu-1.png",
    link: "/menu/canapes",
  },
  {
    title: "Холодные закуски",
    image: "/images/menu-2.png",
    link: "/menu/cold-snacks",
  },
  {
    title: "Салаты",
    image: "/images/menu-3.png",
    link: "/menu/salads",
  },
  {
    title: "Индивидуальное основное блюдо",
    image: "/images/menu-4.png",
    link: "/menu/main-course",
  },
  {
    title: "Горячие блюда на общий стол",
    image: "/images/menu-5.png",
    link: "/menu/hot-dishes",
  },
  {
    title: "Детское меню",
    image: "/images/menu-6.png",
    link: "/menu/kids",
  },
];

export default function MenuSection() {
  return (
    <section id="menu" className="mx-auto max-w-[1440px] px-6 py-[120px]">
      <motion.h2
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: EASE }}
        className="text-center text-[48px] md:text-[72px] xl:text-[96px] font-bold leading-[90%] tracking-[-0.07em] text-[#465A45]"
      >
        МЕНЮ
      </motion.h2>

      {/* Десктопная сетка (от 769px) */}
      <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14 mt-16">
        {menuItems.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 50, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: (index % 3) * 0.1, ease: EASE }}
            whileHover={{ y: -12 }}
          >
            <Link href={item.link}>
              <div className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-[40px] shadow-[0_15px_35px_rgba(70,90,69,0.12)] transition-shadow duration-500 group-hover:shadow-[0_30px_60px_rgba(70,90,69,0.28)]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={420}
                    height={240}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="h-[240px] w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.12]"
                  />
                  <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-[1100ms] ease-out group-hover:translate-x-full" />
                  <div className="pointer-events-none absolute inset-0 rounded-[40px] ring-1 ring-inset ring-white/0 transition-all duration-500 group-hover:ring-white/40" />
                </div>

                <div className="mt-4 flex items-center justify-center gap-2">
                  <h3 className="text-center text-[18px] md:text-[22px] font-bold leading-[110%] text-[#465A45]">
                    {item.title}
                  </h3>
                  <span className="text-[18px] text-[#8FA989] opacity-0 -translate-x-2 transition-all duration-400 group-hover:opacity-100 group-hover:translate-x-0">
                    →
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Мобильный слайдер (до 768px) */}
      <div className="md:hidden mt-16">
        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          loop={true}
          spaceBetween={30}
          className="menu-swiper"
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
          }}
        >
          {menuItems.map((item, index) => (
            <SwiperSlide key={item.title}>
              <motion.div
                initial={{
                  opacity: 0,
                  y: 60,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                whileTap={{ scale: 0.97 }}
              >
                <Link href={item.link}>
                  <div className="cursor-pointer">
                    <div className="overflow-hidden rounded-[40px] shadow-[0_15px_35px_rgba(70,90,69,0.15)]">
                      <Image
                        src={item.image}
                        alt={item.title}
                        width={420}
                        height={240}
                        sizes="100vw"
                        className="h-[240px] w-full object-cover"
                      />
                    </div>

                    <h3
                      className="
                        mt-4
                        text-center
                        text-[18px]
                        font-bold
                        leading-[110%]
                        text-[#465A45]
                      "
                    >
                      {item.title}
                    </h3>
                  </div>
                </Link>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
